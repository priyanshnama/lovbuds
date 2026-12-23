# Lovbuds – Architecture (draft, 2026-12-23)

Status: **draft, not approved, nothing built.** Product rules come from [FEATURES.md](FEATURES.md) and [RESEARCH.md](RESEARCH.md). Where this file adds a rule they do not state, it is marked **(proposed)** or listed in section 5.

## 1. High-level design

```mermaid
flowchart LR
  subgraph Phone
    APP[Flutter app]
  end
  subgraph Firebase
    FA[Auth: phone code]
    FCM[Cloud Messaging]
  end
  subgraph Supabase
    API[Data API + Realtime]
    DB[(Postgres + RLS)]
    ST[(Private storage)]
    EF[Edge Functions]
    CRON[pg_cron]
  end
  AI[AI model]
  RC[RevenueCat]
  LV[Liveness vendor]
  STORE[Play / App Store]

  APP --> FA
  APP -->|Firebase ID token| API
  APP --> EF
  APP --> RC --> STORE
  APP -.camera check.-> LV
  API --> DB
  APP -->|signed URL| ST
  EF --> DB
  EF --> ST
  EF --> AI
  EF --> LV
  EF --> FCM --> APP
  RC -->|webhook| EF
  CRON --> DB
  CRON --> EF
```

### 1.1 Rules the design rests on

1. **The server decides.** The app never enforces a limit, gate, payment or verification by itself.
2. **Anonymity is enforced in the database.** No user can read another user's profile row. Other people are visible only through functions that return the few allowed fields. Photos are served only after an active match.
3. **Simple reads go direct, writes with rules go through functions.** Reads use the Data API under row level security. Every write that has a rule is a Postgres function. Anything calling an outside service is an Edge Function.
4. **Two environments, nothing shared:** Supabase project, Firebase project, app ID and keys.
5. **One service each.** No own server, queue, cache or admin panel. Founders moderate in the Supabase dashboard.

### 1.2 Identity

- Firebase sends the phone code; the app passes the Firebase ID token to Supabase (`accessToken` option).
- Each user needs the custom claim `role: authenticated`.
- **Firebase user IDs are not UUIDs**, so `auth.uid()` cannot be used. Policies read `auth.jwt()->>'sub'` and map it to `profiles.id` through `current_profile_id()`.

## 2. Backend low-level design

### 2.1 Tables

| Table | Key columns | Notes |
|---|---|---|
| `profiles` | id, firebase_uid (unique), handle (unique), dob, gender, city, intent, status, verified_at, trial_ends_at, last_active_at, delete_requested_at | status: onboarding, waitlisted, active, deactivated, suspended, deleting |
| `preferences` | profile_id, wants_genders[], age_min, age_max, receive_tags[] (max 3), verified_only | Drives both matching and letter delivery |
| `answers` | profile_id, question_key, value | The signup questions |
| `photos` | profile_id, storage_path, position | Private bucket |
| `letters` | id, author_id, tag, body, status, health, written_on | status: screening, approved, paused, blocked, dead, withdrawn. `health` is never sent to the app. Unique (author_id, written_on) |
| `letter_deliveries` | letter_id, recipient_id, delivered_at, expires_at, state | Unique (letter_id, recipient_id), so never redelivered |
| `conversations` | id, origin (letter, pick), a_id, b_id, letter_id (one per letter and replier), first_reply_at, decide_at, state | One table for threads and chats |
| `messages` | conversation_id, sender_id, body, status, created_at | Same screening states as letters |
| `match_choices` | conversation_id, profile_id, choice (match, friend) | Hidden from the other side |
| `matches` | conversation_id, state | awaiting_selfie, active, ended |
| `daily_picks` | viewer_id, candidate_id, pick_date, reason, action | Unique (viewer_id, candidate_id), so never repeated |
| `liveness_checks` | profile_id, provider, session_id, result, checked_at | |
| `entitlements` | profile_id, plan, expires_at, source | Written only by the RevenueCat webhook |
| `reports`, `blocks`, `appeals` | reporter, target, subject, state, ai_label, due_at | |
| `banned_phones` | phone_hash, reason | Hashed with a server secret; kept after deletion |
| `device_tokens` | profile_id, token, platform | |
| `outbox` | id, profile_id, type, ref_id, sent_at, attempts | Pending push notifications |
| `webhook_events` | event_id (unique) | Makes webhooks safe to receive twice |

Days are counted in Indian time (`Asia/Kolkata`).

### 2.2 Postgres functions (called by the app)

| Function | Checks | Result |
|---|---|---|
| `complete_onboarding` | 18 or over, phone not banned, gender gate | active or waitlisted; starts the 7-day trial on activation |
| `get_inbox` | | Up to 3 delivered letters: handle, tag, body |
| `open_reply` | called by `send-reply` after screening: delivery yours and unexpired, not blocked | creates the conversation, sets `decide_at` = first reply + 4 days |
| `send_message` | chats after a match only: member, open, not blocked | stored; push queued |
| `choose` | `decide_at` passed; for "match": paid or trial, and has a photo | both "match" creates a match |
| `get_today_picks` | paid or trial | up to 3: handle, some answers, reason |
| `act_on_pick` | pick is yours; a like needs a photo | like or skip; mutual like creates a match |
| `get_match_profile` | match is active | handle, answers, photo paths |
| `report`, `block`, `appeal` | | |
| `deactivate_account`, `request_deletion` | | logging in cancels a pending deletion |

**Gender gate:** the count and the admission happen in one transaction under an advisory lock, so two men joining at once cannot both take the last place. It counts only verified men and women active in the last 30 days, lets the first 5 founder-chosen men in, and admits waiting men in joining order.

**Delivery filters:** never your own letter, never across a block, and only verified authors of the chosen genders if the recipient asked for that.

**Chats from the trial** stay usable after it ends.

### 2.3 Edge Functions

| Function | Trigger | Does |
|---|---|---|
| `submit-letter` | app | Daily limit, length, code rules (phone, link, handle, UPI), then AI screening |
| `send-reply` | app, before a match | Code rules, then AI screening; only then delivered and pushed |
| `generate-picks` | daily job | SQL hard filters (intent rule in FEATURES.md); people who liked the viewer take places first, unmarked; AI ranks the rest and writes the reasons |
| `triage-report` | new report | AI label; suspends first on clear abuse |
| `liveness-start`, `liveness-finish` | app | Calls the provider; only the server records a result |
| `revenuecat-webhook` | RevenueCat | Checks the secret, dedupes, updates `entitlements` |
| `send-push` | job | Drains `outbox` to FCM. No letter or message text in the notification |
| `purge-accounts` | daily job | Deletes data, files, the Firebase user and the RevenueCat customer |

Two providers sit behind one interface each, chosen by server config:

- `AiProvider`: Gemini free in dev, prod to be decided. Sends no IDs, phone numbers or handles.
- `LivenessProvider`: `fake` in dev, prod to be decided. The function refuses to start if `fake` is set in prod.

If screening fails or the AI limit is hit, the letter stays in `screening` and is retried. It is never delivered unscreened.

### 2.4 Scheduled jobs

| Job | How often |
|---|---|
| Retry screening, send push | every minute |
| Expire 24-hour deliveries and pass letters on; deliver new ones | every 15 minutes |
| Close silent threads (48 hours); open day-4 choices | hourly |
| Generate picks; admit waiting men; purge accounts (90 days after delete, 180 days deactivated without login) | daily |
| Database export (free plan has no backups), encrypted, stored off Supabase | daily |

### 2.5 Main flows

**Letter:** write → `submit-letter` → approved → delivery job gives it to one person who receives that tag → 24 hours → health starts at 7 (highest 10): ignored or "Let it pass" -1, reply +3 and opens a conversation for that replier; a report pauses it. It moves on until health is 0 or it is 30 days old. Values live in server config.

**Day 4:** conversation reaches `decide_at` → each chooses → both "match" → both pass the selfie check → match active → photos and chat.

**Payment:** app buys through RevenueCat with `appUserID = profiles.id` → webhook → `entitlements` → functions read it on every paid action.

## 3. Frontend low-level design

### 3.1 Structure (MVVM, feature first)

```
app/lib/
  main.dart
  core/
    config/      AppConfig (exists)
    di/          get_it setup; calls each feature's registration
    theme/       from design/build/lovbuds_theme.dart
    router/      routes and guards
    supabase/    client, token callback
    errors/      server error codes -> plain messages
  shared/
    domain/      Result, Failure, view state (loading, data, error)
    ui/          buttons, cards, tags, empty and error states
  features/
    auth/  onboarding/  letters/  conversations/  picks/
    match/  paywall/  safety/  settings/
      data/         repository (the only code that talks to Supabase)
      domain/       plain models, repository interface
      application/  ChangeNotifier controllers
      view/         screens and widgets
      <feature>_registration.dart
```

### 3.2 Layers and state

View → controller (`ChangeNotifier`, rebuilds through `ListenableBuilder`) → repository → Supabase. Views never call Supabase directly.

- Controllers expose one shared loading / data / error type.
- Repositories return `Result` (`Ok` or `Err` with a `Failure`), not exceptions.
- DI: `get_it` (`sl`), registered by hand in each feature's registration file. No `injectable`.
- No BLoC, Riverpod, `freezed` or code generation. No local database; only the letter draft is saved on the phone (`shared_preferences`).
- Tests: controllers with fake repositories, widget tests, `mocktail`.

Packages: `supabase_flutter`, `firebase_core`, `firebase_auth`, `firebase_messaging`, `firebase_crashlytics`, `get_it`, `go_router`, `purchases_flutter`, `image_picker`, `shared_preferences`, `google_fonts` (present); `mocktail` for tests. The liveness package follows the vendor choice.

The pattern follows the Sunshine parent app, without its extra packages, design system or text rules.

### 3.3 Navigation

| Guard, in order | Goes to |
|---|---|
| Not signed in | welcome, phone code |
| Profile incomplete | age, gender and preferences, questions |
| Waitlisted | waitlist |
| Suspended | appeal |
| Otherwise | tabs: Letters, Today, Chats |

| Screens | Reference in `design/examples/` |
|---|---|
| Welcome, questions, waitlist | `welcome`, `question`, `waitlist` |
| Inbox, read, write | `letter`, `write`, `empty` |
| Today's three | `picks`, `empty` |
| Conversation, day-4 choice | `chat`, `day4` |
| Selfie, paywall | `selfie`, `paywall` |
| Report, block, settings, delete | `report`, `settings`, `confirm` |

### 3.4 Behaviour

- New messages arrive through Supabase Realtime while a conversation is open; otherwise by push, which opens the right screen.
- Lists reload on app resume.
- Buttons disable while sending; server limits make a double tap harmless.
- Each environment has its own Firebase config files and RevenueCat public key. Only public keys are in the app.

## 4. Build order (proposed)

1. Projects, sign-in, onboarding, gender gate.
2. Letters: write, screen, deliver, reply.
3. Conversations, push, report and block.
4. Day-4 match, selfie (faked), photos.
5. Daily picks.
6. Paywall and subscriptions.
7. Deletion jobs, backups, store review items.

## 5. Assumptions still to confirm

1. A letter is held by one person at a time.
2. "48 hours silent" means no message from either side.
