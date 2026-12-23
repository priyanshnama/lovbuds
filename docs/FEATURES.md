# Lovbuds – Features and mode of the app

Built under the Ganax studio. Status as of 2026-12-20: concept settled, nothing built, nothing validated. Every item below comes from a decision recorded in [RESEARCH.md](RESEARCH.md) (section "Decisions so far"); that file has the reasoning, sources and risks. Where a point is still open it says so.

## 1. What the app is (mode)

- **One line:** an anonymous, letter-based way to meet people who understand you, with an AI that picks 3 people a day. Romance is possible but is not the headline.
- **Audience:** people aged 18 to 30 in Bangalore, with a focus on those who have been hurt, lost trust in dating, or never dared to approach anyone. Not a marriage or matrimony product.
- **Front door wording:** "meet people who understand". First screens avoid "dating" and "find love".
- **Intent:** every person states their own: casual, relationship, not sure, or just company with no pressure. Intent is a hard filter.
- **Identity:** anonymous on screen (handle only, no photo or real name) and verified behind the scenes.
- **Business mode:** freemium at ₹299 a month, invite-only launch, goal is break-even on running costs, with a pitch for funding alongside.
- **Platforms:** Android and iOS from one shared codebase (Flutter recommended).
- **Privacy of the idea:** keep it private until the pitch; the landing page should talk about the audience and the feeling, not the exact mechanics.

## 2. Features in v1

### 2.1 Joining
- **Open waitlist from day one.** Anyone can sign up for the waitlist at once. Web sign-ups are not linked to app accounts; the in-app queue is ordered by when a person joined in the app.
- **Verification before use:** phone number one-time code and an age check (18 or over) before sending or receiving any letter.
- **Gender balance gate:**
  - Women, non-binary and other users join any time with no cap.
  - A man is admitted only if men stay at 55% or less of counted accounts. Otherwise he sees a polite waitlist screen (soft wording, no invented queue positions, never says it depends on women).
  - Counted accounts: verified and active in the last 30 days, men against women only.
  - The first 5 men (chosen by the founders) get in before any women join; the strict rule applies from the 6th man.
  - Waiting men are let in in the order they joined and are notified.
  - The waitlist link is shared with women first.
- **Signup questions (10, tappable, about 2 minutes):** what you are looking for; a free evening; weekend energy; planned or spontaneous; how you like to talk; interests (up to 5 of about 20); importance of shared language or background (soft preference only); one thing you will not compromise on. Also (9) who would you like to meet: women, men, non-binary people, any number of them; (10) what ages, a range within 18 to 30, pre-filled at 3 years either side of your own. Both can be changed in settings. To add: one question on what you hope for after what happened.

### 2.2 Letters (free)
- Write 1 letter a day, 150 to 5,000 characters (maximum set by Priyansh 2026-12-21), with one tag from seven tags.
- Receive up to 3 letters a day, from the tags you choose (pick up to 3 tags to receive).
- Letters are delivered at random to people who chose that tag, any gender.
- A letter stays on a profile for 24 hours, then moves on. It is never redelivered to the same person.
- Each letter has hidden health points: passing on lowers them, interaction raises them, and at 0 or below the letter stops travelling. It starts at 7 (highest 10): no response in 24 hours or "Let it pass" takes 1, a reply adds 3. A replied letter keeps travelling, each reply opening its own private conversation. A report pauses it until reviewed, and every letter ends after 30 days.
- A reply opens a thread. Both sides stay anonymous (handle only).
- The 4 days run from the first reply. On day 4 each side chooses "match" or "friend". A match needs both sides.
- "Friend" stays free. If nobody replies for 48 hours, the thread closes quietly with no notification.
- Open: the exact names of the seven tags (examples so far: love, thought, venting, suggestion, advice).

### 2.3 AI daily picks (paid after the trial)
- Up to 3 people a day, shown anonymously: handle, a few answers, a one-line reason that quotes real overlap from the signup answers, no photo.
- Hard filters that are never broken: compatible intent, age range both ways, gender preference both ways, city or distance.
- Compatible intent: Casual sees Casual and Not sure; Relationship sees Relationship and Not sure; Not sure sees Casual, Relationship and Not sure; Just company sees only Just company.
- The AI ranks within those filters and writes the reason.
- Fewer than 3 when that is all that fits; never padded with weak matches. A short or empty day gets a plain, friendly message pointing to letters.
- Someone already seen or skipped does not return.
- If you like someone, you appear in their next picks (inside their 3, without saying you liked them), if the hard filters allow and they have not already seen you.
- Mutual like reveals photos and opens chat.
- A photo is asked for, and required, before a person's first like or "match"; not at signup.
- The app logs how many days each user got a full 3 picks (this gates opening a second city).

### 2.4 Match, photo reveal and chat
- A match (mutual like on a pick, or both choosing "match" on day 4) triggers a selfie liveness check, then reveals photos and opens a chat.
- Chats from matches made in the 7-day trial stay usable.

### 2.5 Pricing and paywall
- 7 days with all features open, then a free tier plus a paid plan.
- **Free:** letters (write 1, receive 3 a day), replying, choosing "friend".
- **Paid (₹299 a month, monthly only):** AI daily picks, matching, photo reveal and chat.
- **Paywall moment:** the day-4 "match" step (and daily picks after the trial), with a plain message, not a trick.
- Trial referral (+3 days, up to 4) and the "skip the waitlist with referred women" option are **v2**.
- Not in v1: student price, weekly plan.

### 2.6 Safety and moderation
- Letters, and every message before a match, are screened automatically before delivery; chats after a match only if reported. No phone numbers, handles, links or UPI IDs in letters.
- One-tap report and block on every letter and chat; the sender stays anonymous to the recipient.
- Repeat offenders are suspended; the verified phone number (stored hashed) blocks easy re-signup.
- Recipients can limit incoming letters to verified accounts of chosen genders.
- Appeal path for wrongly blocked letters. Promise: reports reviewed in 24 hours, appeals in 72 hours. Clear abuse (threats, minors, scams) is suspended first and reviewed after.
- AI sorts reports into likely harmless, likely harmful and unclear; the founders review the last two.
- Rules ban compensated ("sugar") dating and any contact-detail sharing in letters.
- Extra scam protection for vulnerable users is still to be designed.
- Trigger to hire help or pause invites: reports growing faster than the founders can review.

### 2.7 Data and privacy
- Kept: selfies, letters, chats and answers (decision against the minimal-data recommendation; legal risk noted).
- Settings offer two options (decided 2026-12-21). **Delete account:** the data is permanently deleted 90 days after the delete button is pressed (the account is hidden from others at once; logging in within the 90 days cancels the deletion, confirmed 2026-12-21; after day 90 it is final). **Deactivate account:** the account is paused and hidden, and is deleted after 180 days with no login.
- Deleting removes the profile, answers, selfie, photos and the person's own letters and messages.
- Kept minimally after deletion: a hashed phone number and a ban flag for suspended users, plus the reports behind a ban. The other side of a thread keeps their copy, showing "deleted user".
- One plain-language consent screen at signup.
- Needs a lawyer check against India's DPDP Act before launch.

## 3. Out of v1

- Kundli, palm and handwriting features (parked, may return as an optional extra).
- Referral rewards and the skip-the-waitlist referral (v2).
- Discovery by state or country, the "ghosting reputation" idea and any hand-off to Instagram or WhatsApp (early ideas, not chosen).
- Any city other than Bangalore, until most users get a full 3 picks a day.
- Student or weekly pricing.

## 4. Launch and money

- **First city and group:** Bangalore, anyone aged 18 to 30, first signups through the founders' networks and word of mouth, no paid ads.
- **Success rule:** break-even on running costs. First estimate for 2027: about ₹2.1 lakh (lean, about 1,000 active users, about 80 paying) to about ₹6.5 lakh (moderate, about 5,000 active users, about 250 paying). These are my assumptions, not vendor quotes.
- **Funding:** the founders look for online pitching platforms and competitions; break-even stays the rule until funding arrives.
- **Costs counted:** backend and database, AI, SMS one-time codes, selfie checks, Google Play and Apple developer accounts, domains, legal.

## 5. Technology (base decided 2026-12-22)

- One shared codebase for Android and iOS: Flutter.
- Database, storage, chat, server code and scheduled jobs: Supabase, separate dev and prod projects, free plan to start; prod moves to Pro when it outgrows the free limits or payments start. Daily database export while on the free plan.
- Phone-code login and push notifications: Firebase (Authentication and Cloud Messaging).
- AI for letter screening and pick reasons: Gemini's free tier (Flash-Lite) in dev, with made-up letters only. Prod model not yet decided; a small, low-cost one.
- Selfie liveness check: a paid vendor in prod (to be decided later). Faked pass or fail in dev.
- Subscriptions: Google Play and Apple billing through RevenueCat.
- Still open: prod AI model, which selfie vendor.
- Hosted at `lovbuds.ganax.app` for now; register `lovbuds.com` and `.app` when possible.

## 5b. Look and feel

- Design language settled 2026-12-22: see [design/](../design/README.md). Not yet applied to the landing page or app.

## 6. Still open

- Exact names of the seven letter tags.
- Whether a pure "healing" positioning pitches better than a quiet dating app (test with Kshitij).
- How the pivot changes the signup questions and tone beyond the points above.
- Landing page content and build (decided: landing page first, then the deck, 2026-12-21).
- Lawyer checks: DPDP, trade mark for Lovbuds, privacy policy.
- Real quotes for SMS, selfie verification and hosting.
- Store policies for an app aimed at hurt or vulnerable people.
