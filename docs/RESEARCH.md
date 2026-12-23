# Dating app – Research base

Started 2026-12-19. Status: research phase, nothing validated yet. Planned path: idea brief, then a landing page and waitlist test, then a small app only if behaviour passes pre-set criteria.

Studio: Ganax is the house (studio) this app is built under. It is not the app's name.

App name: **Lovbuds** (chosen by Priyansh, 2026-12-20). Earlier candidates and checks are in section 5b. The old `trisool.app` domain is no longer the name. Still to do: trademark search, domain registration and store-name reservation (see 5b and next steps).

## Decisions so far (grill session, started 2026-12-20)

- **Not marriage-minded.** Lovbuds is not a marriage or matrimony product. This changes how to read earlier notes: "serious, marriage-minded" in the 4 Oct chat no longer holds, and the kundli feature (1b) is now an open question, because kundli matching is a marriage ritual.
- **Intent: open to anything (decided by Priyansh, 2026-12-20).** Each person states their own intent: casual, relationship or not sure. Not relationship-only. Consequences to design for: intent must be visible and respected in matching, because mismatched expectations are a core complaint in the reviews and chat (use it as a filter, not just a label); casual intent raises the stakes on consent, safety and verification; Play bans compensated ("sugar") dating, so the app must prohibit it in its rules.
- **Identity: anonymous on screen, verified behind the scenes (decided by Priyansh, 2026-12-20).** Users show only a handle, no photo or real name. Phone-number OTP and an age check are required before sending or receiving letters. A selfie liveness check comes at the day-4 step, before anyone chooses "match".
- **"Match" in v1 (decided by Priyansh, 2026-12-20):** a match reveals photos and opens a chat, and the AI engine is in v1. This overrides the friend's phasing (letters first, AI matching later). Consequences: v1 is bigger (letters, AI matching, verification, reveal and chat), and the AI needs enough users to find good matches, which is the cold-start problem again. Still to define: what the AI actually does in v1.
- **AI engine in v1 = daily picks only (decided by Priyansh, 2026-12-20).** The AI asks questions and picks 3 people a day. Each pick shows anonymously (handle, a few answers, a one-line reason, no photo). If both like each other, photos reveal and chat opens. Letters stay separate: random delivery by tag, with the day-4 match-or-friend choice. With a small pool, show fewer than 3 instead of padding with weak matches.
- **Kundli, palm and handwriting: out of v1 (decided by Priyansh, 2026-12-20).** May return later as an optional extra. Section 1b stays as a parked idea.
- **Matching inputs: hard filters plus a short question set (decided by Priyansh, 2026-12-20).** Hard filters that are never broken: compatible intent, age range both ways, gender preference both ways, distance or city. A short signup question set (about 8 to 10 tappable questions on how you spend time, what you value, how you communicate, what you want). The AI ranks within the filters and writes the one-line reason. In a small pool strict filters will often leave fewer than 3 eligible picks.
- **Pricing model: freemium (decided by Priyansh, 2026-12-20).** All features open for 7 days, then a free tier plus a paid subscription. Working split, not fully confirmed: **free** = letters (write 1, receive 3 a day) and replying; **paid** = the AI daily picks, matching and the photo reveal with chat. Chats from matches made during the trial stay usable. Referral extends the trial (3 days, up to 4 if the referred person becomes a regular user). Open: the price (test ₹249 to ₹399 a month, monthly only, no weekly plan), and a clear paywall message at the day-4 "match" step, because people who bonded over letters will hit it there.
- **Letter safety: screen before delivery (decided by Priyansh, 2026-12-20).** Letters are checked automatically before they reach anyone. No contact details or links in letters (phone numbers, social handles, links, UPI IDs removed or blocked), to cut off Telegram and payment scams. One-tap report and block on every letter, with the sender anonymous to the recipient. Repeat offenders suspended, with the verified phone number blocking easy re-signup. Recipients can limit incoming letters to verified accounts of the genders they choose. Innocent letters blocked by mistake need an appeal path. Also needed for Google Play's rules on user-generated content.
- **First city: Bangalore (decided by Priyansh, 2026-12-20).** Launch in Bangalore only, invite-only from a waitlist in batches, keeping men and women roughly balanced. Do not open a second city until most users get a full 3 picks a day. The first batch should come through the founders' own networks and word of mouth, not paid ads. Still to pick: the first group within Bangalore.
- **First group: anyone aged 18 to 30 in Bangalore (decided by Priyansh, 2026-12-20).** Not limited to working professionals. Consequences: students and young professionals mix, so the paid tier will convert less than with professionals only; 18 is the hard lower limit with a real age check (Google Play requires blocking minors for dating apps, and DPDP rules cover under-18s); the age-range filter has to keep 18 and 30 year olds from being matched by default.
- **Definition of success: break-even (decided by Priyansh, 2026-12-20).** Money earned from the app should equal its running cost. The venture is a success if it runs at break-even; it is not required to make a profit. Engagement numbers (waitlist, letters written, day-7 retention) are leading indicators, not the goal.
  - Break-even formula: monthly running cost ÷ net revenue per paying user = paying users needed. Net revenue per paying user = price minus Google's cut (15% on subscriptions) minus tax. Running cost must include variable costs that grow with users: AI calls (question analysis, daily picks, letter screening), SMS OTP, and selfie liveness checks (only at the match step, which is why verification is placed there).
  - Illustration with assumed numbers, to be replaced with real ones: monthly cost ₹30,000, price ₹299 a month, net about ₹215 after tax and store cut means roughly 140 paying users. At 5% of active users paying that is about 2,800 active users; at 10%, about 1,400. The research found 3% to 15% of users pay, so real conversion is uncertain.
  - **2027 budget target (Priyansh, 2026-12-20):** total spend for the whole of 2027 (backend, database, AI, SMS and verification, Play account, other) is what the app has to earn back. Save money wherever possible.
  - **First estimate for 2027 (my assumptions, not quotes; ₹90 per $1; excludes Priyansh's own time):**
    - Fixed costs, about ₹1.02 lakh a year: Supabase Pro about ₹2,250 a month plus storage (₹3,000 a month, ₹36,000), small extra server or queue and monitoring (₹1,500 a month, ₹18,000), domains (₹6,000), Google Play developer account ($25 one-time, about ₹2,250, from memory, not verified), legal (trade mark filing, IP and DPDP advice, privacy policy: about ₹40,000, a guess).
    - Variable costs per user: AI about ₹5 per active user per month (Haiku 5.5 at $0.10 in and $0.50 out per million tokens, with generous allowance for long prompts and thinking; Sonnet 5.5 at $2 and $10 would be about 6 times more), SMS OTP about ₹2 per signup, selfie liveness about ₹13 per check (only users reaching the day-4 match step, assumed 40%).
    - **Lean case** (about 1,000 active users on average, 2,000 signups in the year): about ₹2.0 lakh including a 15% buffer. About 80 paying users on average needed at ₹299 a month (net about ₹215 each), which is about 8% of active users.
    - **Moderate case** (about 5,000 active users, 8,000 signups, extra backend load, a few hours a week of paid moderation help): about ₹6.4 lakh including buffer. About 250 paying users on average needed, which is about 5% of active users.
    - Biggest swing factor: AI model choice and how many picks are generated for free users. Picks are a paid feature, so only trial and paying users should trigger AI ranking; letters screening is cheap on the smallest model.
    - Not included: marketing spend, Apple developer account ($99 a year, only if iOS is added), payment gateway if used outside Play billing, any salaries, tax on profit.
- **Test price: ₹299 a month, monthly billing only (decided by Priyansh, 2026-12-20).** Break-even at this price is about 80 to 250 average paying users in 2027 (see budget estimate above). Student or weekly pricing: not in v1.
- **Paywall: day-4 match step (decided by Priyansh, 2026-12-20).** After the 7-day trial, choosing "match" on a letter thread (and AI daily picks) shows a plain message: matching and photo reveal are part of the paid plan at ₹299 a month. Choosing "friend" stays free. Matches made during the trial keep their chat.
- **Signup questions: 8 tappable, no typing, about 2 minutes (decided by Priyansh, 2026-12-20).** (1) What are you looking for right now (casual, relationship, not sure); (2) free evening: staying in, small group of friends, or out; (3) weekend energy: slow and quiet or busy and out; (4) planned or spontaneous; (5) how you like to talk: long messages, short and quick, or voice notes; (6) interests, up to 5 from about 20; (7) how important is a shared language or background (not at all, somewhat, very); (8) one thing you won't compromise on, from a short list. Only question 1 is a hard filter; the rest feed the AI ranking, and question 7 is a soft preference only, never a hard filter. Each daily pick's one-line reason must quote real overlap from these answers.
- **Letter rules (decided by Priyansh, 2026-12-20).** Write: 1 letter a day, up to 5,000 characters (maximum raised from 1,000 by Priyansh, 2026-12-21; the 150-character minimum stays unless he says otherwise), one tag from the seven. Receive: up to 3 a day from the tags the person chose. A letter stays 24 hours on a profile, then moves on; an unanswered letter is never redelivered to the same person. A reply opens a thread; both sides stay anonymous (handle only). The 4 days run from the first reply; on day 4 each side picks "match" or "friend"; a match needs both and triggers the selfie check and the paywall. If nobody replies for 48 hours, the thread closes quietly with no notification; they can start again with a new letter.
- **Platforms: Android and iOS at v1 (decided by Priyansh, 2026-12-20).** Budget effect: add the Apple developer account ($99 a year, about ₹8,900), taking the 2027 estimate to about ₹2.1 lakh (lean) and ₹6.5 lakh (moderate), roughly 4 more paying users needed. Apple takes a store cut on subscriptions (15% under its small business programme, from memory, to verify). Apple's review is stricter for dating apps (user-generated content rules: report and block, content filtering, age rating), and testing doubles. Build approach not yet decided.
- **Build approach: one shared codebase for Android and iOS (decided by Priyansh, 2026-12-20).** Framework recommended: Flutter. Platform-specific testing still needed for push notifications, store billing and selfie liveness.
- **Moderation: founders moderate at first, AI does the first pass (decided by Priyansh, 2026-12-20).** AI screens letters and sorts reports into likely harmless, likely harmful, and unclear; founders review the last two. Promise: 24 hours for reports, 72 hours for appeals; clear abuse (threats, minors, scams) is suspended first and reviewed after. Trigger to hire help or pause invites: reports growing faster than founders can review.
- **Gender balance gate (decided by Priyansh, 2026-12-20).** Women can join any time, with no cap. When a man tries to join, the app checks whether admitting him keeps men at 55% or less of accounts (so at most 55% men to 45% women). If yes, he gets in; if it would break the rule, he is stopped and shown a waitlist screen. The waitlist wording must not say it depends on women; use soft, polite wording (for example that Lovbuds is opening in small batches and he will be told when his turn comes), and keep it true (no invented queue positions). Skip-the-wait option: a man can skip the waitlist by bringing 3 to 5 referrals of women who are already on the app; this referral skip is **v2, not v1**. **How the ratio is counted (decided by Priyansh, 2026-12-20):** only verified accounts active in the last 30 days count, so a woman who leaves frees a place; non-binary and other users are not counted in the ratio and can join any time, like women; the rule switches on only after the first 20 accounts (founders invite the first women by hand); waiting men are let in strictly in the order they joined the waitlist and are notified.
- **Launch access: open waitlist from day one (decided by Priyansh, 2026-12-20).** Anyone can join the waitlist immediately; women are admitted at once, men by the 55% rule. Replaces the earlier idea of hand-inviting the first 20 (founders' circles are still the first source of signups). **First men (decided by Priyansh, 2026-12-20):** the first 5 men are admitted before any women join (chosen by the founders: founders and trusted friends, to test and report problems); from the 6th man on, the 55% rule runs strictly. The waitlist link is shared with women first through the founders' networks so women are in before the wider waitlist reaches men. This replaces the earlier "rule switches on after the first 20 accounts" line.
- **Small pool behaviour (decided by Priyansh, 2026-12-20).** Show fewer than 3 daily picks when that is all that fits; never pad with poor matches. A short day gets a plain line (Lovbuds is small right now, so only people who really fit are shown). No picks at all: friendly message pointing to letters. Someone already seen or skipped does not return. Log how many days each user got a full 3 picks; that figure gates opening a second city.
- **Data retention: keep everything (decided by Priyansh, 2026-12-20; against my recommendation of minimal, short-lived data).** Selfies, letters, chats and answers are kept. Risks to check with a lawyer before launch: India's DPDP Act expects data to be kept only as long as the purpose needs and deleted when a person withdraws consent or asks for erasure; a breach of selfies and private letters would do far more damage to a dating app than to most apps; more stored data also means more security work and cost. Open: whether deletion on request is honoured (see next decision).
- **Account deletion and deactivation (updated by Priyansh, 2026-12-21; replaces the earlier 30-day deletion rule of 2026-12-20).** Settings offer both. **Delete:** the account data is permanently deleted 90 days after the delete button is pressed (the account disappears from other users at once; logging in within the 90 days cancels the deletion, confirmed by Priyansh 2026-12-21; after day 90 it is final). **Deactivate:** the account is paused and hidden; a deactivated account that has no login for 180 days is deleted. Points to check with a lawyer: 90 days is longer than the 30 days I recommended, and India's DPDP Act expects erasure when a person withdraws consent or asks for it, so confirm that a 90-day wait is acceptable. Apple also requires an in-app way to delete. Removed at the end: profile, answers, selfie, photos, the person's own letters and messages. Kept minimally: hashed phone number and a ban flag for suspended users, plus reports that explain a ban. The other side of a thread keeps their copy, showing "deleted user". Backups age out within 30 days if possible. Apple also requires an in-app delete option.
- **Pivot (direction from Kshitij's five voice notes of 2026-12-20; Priyansh confirmed my reading the same day; transcripts were rough Hindi, so details are interpreted).** (1) Narrower audience: people who have been cheated on or heartbroken, who have lost trust in dating, or who have never dared to approach anyone and feel they are not good-looking; "emotionally hurt people" are a large market everywhere and can be found in Discord and other open communities. (2) Stay out of the open dating-app crowd, where catfish (fake profiles) are common. (3) Possibly remove the romantic ("prem") option; garbled, to be confirmed. (4) A smaller plan: look for online pitching platforms and competitions, make a proper presentation, pitch together; if funded, initial costs are covered. (5) Keep the idea private; build it and use Claude to put it into clear words. Not yet decided: how much of the earlier decisions (concept, age group, Bangalore, 55% gate, pricing, break-even goal) still stand. Open risks: break-even vs funding as the goal; Play and Apple treatment of an app for hurt people; safeguards for vulnerable users, who are the usual targets of romance scams.
- **Pivot scope: romance stays possible, not the headline (decided by Priyansh, 2026-12-20).** Front door is "meet people who understand", for people who have been hurt or lost trust; first screens avoid "dating" and "find love". Intent question gets a fourth choice, "just company, no pressure", and stays a filter. Letters, day-4 match-or-friend, daily picks, 55% gate, ₹299 and the day-4 paywall carry over for now. To add: a signup question about what the person hopes for after what happened, softer writing throughout, stronger scam protection. Still to test with Kshitij: whether a pure "healing" pitch works better for funding.
- **Goal: pitch for funding, and break-even until then (decided by Priyansh, 2026-12-20).** Break-even remains the operating rule and the 2027 budget (about ₹2.1 lakh lean to ₹6.5 lakh moderate) stays the cost target until funding arrives. In parallel, Kshitij looks for online pitching platforms and competitions; the two pitch together with a proper presentation. Implications: the pitch needs a story and waitlist numbers more than a full app; the waitlist test supplies those; funding terms (equity, growth expectations) must be weighed before accepting, since investors push for faster growth than the invite-only, balanced rollout.
- **First pitch asset: waitlist landing page, then the deck (decided by Priyansh, 2026-12-21).** The page at `lovbuds.ganax.app` collects signups (phone code and age check as already decided) and supplies the numbers for the deck: signups, share of women, shares of the link. Wording describes the audience and the feeling, not the letter and pick mechanics, because the idea is meant to stay private until the pitch. The deck follows once a few weeks of numbers exist.
- **Landing page collects nothing for now (decided by Priyansh, 2026-12-21).** No phone number, age, gender or any other signup data is collected at this stage. This overrides the signup-and-numbers plan in the previous decision: without a form the page cannot supply signup counts, women's share or link shares for the deck, so traction evidence must come from elsewhere (for example conversations and interviews, and interest gathered by hand through the founders' networks). Open: what the page does instead, and whether it uses any visit tracking.
- **Waitlist form on the landing page (decided by Priyansh, 2026-12-22).** Replaces "collects nothing". A `/join` page asks for email, age (18 to 30), gender and 8 single-choice questions supplied by Priyansh (in `landing/questions.js`), with a consent box. Every question is optional; email, age, gender and consent are required. No phone number or code yet. Answers are stored in a Cloudflare D1 database; deletion requests go to the address shown on the form. Lawyer check on the consent wording and DPDP is still open. These 8 questions differ from the 8 app signup questions decided on 2026-12-20; whether they replace them is not decided.
- **Design language (decided by Priyansh, 2026-12-22).** Direction "Playful Connection": playful outside, emotionally meaningful inside. Logo "Two voices" (two overlapping speech bubbles, lowercase wordmark). Tagline "Meet people who understand". Colour roles, type (Poppins, DM Sans, Fredoka) and corner radii locked. Rules and values are in `design/`. Still open: error and warning colours, spacing and motion scales, dark mode, trade mark check for name and logo. The live landing page and the app theme have not been moved to it yet.
- **Tech stack base (decided by Priyansh, 2026-12-22).** Goal: dev almost free, prod at minimal pay. App: Flutter. Database, storage, chat, server code and scheduled jobs: Supabase, with one dev and one prod project, both starting on the free plan. Phone-code login: Firebase Authentication, connected to Supabase as a third-party login. Push notifications: Firebase Cloud Messaging. One Firebase project each for dev and prod; dev uses test phone numbers so no SMS is sent. Appwrite and our own server were not chosen.
  - Free prod has no automatic backups: add a daily database export from day one (it does not cover photos). Move prod to Supabase Pro ($25 a month) near the free size limits (about 500 MB of data and 1 GB of files, from memory) or when taking payments starts.
  - Budget effect: the 2027 estimate above assumes Supabase Pro all year and SMS at about ₹2 per signup. Firebase SMS to India is about $0.07 (about ₹6) each, so the estimate needs redoing.
  - Still open: AI model for screening and pick reasons in prod (dev is decided below), which selfie liveness vendor, and whether Firebase SMS in India needs DLT registration.
- **Selfie check: a paid liveness vendor (decided by Priyansh, 2026-12-22).** Not reviewed by hand by the founders. It stays at the match step only. Vendor not yet chosen; the budget's about ₹13 per check is an assumption, not a quote.
- **Selfie check in dev: faked (decided by Priyansh, 2026-12-22).** Dev returns a pass or fail result without calling a vendor, so it costs nothing. Real checks only to test the camera flow, with the developer's own face. The fake must never be available in prod builds or the prod server. Prod vendor: to be decided later.
- **AI for dev: Gemini free tier, Flash-Lite (decided by Priyansh, 2026-12-22).** Made-up letters only, never real users' text, because Google uses free-tier content to improve its products. Keep the model name and key in server config so prod can use a different model, and retest screening on the prod model before launch. Free limits (about 500 requests a day, from third-party readings) to be checked in Google AI Studio. Prod model still open: Claude Haiku 5.5 is the one assumed in the budget.
- **Subscriptions: RevenueCat on top of Google Play and Apple billing (decided by Priyansh, 2026-12-22).** Chosen over writing receipt checks and store notices ourselves. The 7-day trial stays our own server logic. Free up to about $2,500 of monthly revenue, then about 1% (from memory, to verify).
- **A liked person sees the liker in their next picks (decided by Priyansh, 2026-12-23).** The liker appears among the other person's next 3, without saying they liked. It never breaks the hard filters or shows someone already seen or skipped. A like from both sides makes the match.
- **Letter health (decided by Priyansh, 2026-12-23).** Each letter has internal health points, never shown to users. Passing from one person to the next lowers them, an interaction raises them, and the letter dies at 0 or below. Numbers (decided the same day, kept in server config so they can be tuned): starts at 7; 24 hours with no response -1; "Let it pass" -1; a reply +3; highest 10; a report pauses it until reviewed; it ends after 30 days whatever its health. A replied letter keeps travelling, and each reply opens its own private conversation.
- **Intent compatibility for daily picks (decided by Priyansh, 2026-12-23).** Casual sees Casual and Not sure; Relationship sees Relationship and Not sure; Not sure sees Casual, Relationship and Not sure; Just company sees only Just company. Applies to picks only; letters still go by tag.
- **Two preference questions added at signup (decided by Priyansh, 2026-12-23),** making 10: (9) who would you like to meet: women, men, non-binary people, any number of them; (10) what ages, a range within 18 to 30, pre-filled at 3 years either side of your own. Both can be changed in settings.
- **Photo required before the first like or "match" (decided by Priyansh, 2026-12-23).** Not asked at signup. Photos stay hidden until both people match.
- **All messages before a match are AI-screened (decided by Priyansh, 2026-12-23),** like letters: code rules, then AI, before delivery. Chats after a match are not AI-screened unless reported.
- **Web waitlist sign-ups are not linked to app accounts (decided by Priyansh, 2026-12-23).** Everyone starts fresh in the app; the gender-gate queue is ordered by when a person joined it in the app.
- **Flutter app pattern (decided by Priyansh, 2026-12-23).** MVVM, feature first: `data`, `domain`, `application`, `view`. `ChangeNotifier` controllers, `get_it` registered by hand per feature, a `Result` type, `go_router`. No BLoC, Riverpod or code generation. Details in `docs/ARCHITECTURE.md` section 3.
- App name Lovbuds, hosted at `lovbuds.ganax.app` for now.
- **Sweet Loom is a real app:** "sweet loom: AI matched dating" on Google Play (developer Swweetter, 4.4 stars, checked 2026-12-20). So the "Sweet Loom-style" idea in section 1 is a reference to an AI-matched dating app that already exists.
- **Direction, friend's answer (relayed by Priyansh, not yet confirmed by Priyansh himself):** combine two things in one app: connecting with people anonymously (the Sweet Loom side) and swapping letters (section 1e). Launch with letter swapping first, watch the response, then enhance. The AI matching with profile pictures and the rest come later, added gradually. This is a phased build, with letters as the first product and AI matching as a later layer. The voice note was garbled in transcription; this is the pasted text.

## 1. Origin: the seed conversation (4 Oct 2026)

Source: private Instagram chat export between Priyansh and a friend. Paraphrased only; do not quote it in public copy, landing pages or decks.

Ideas that came up:

- **Positioning:** AI + dating app + serious, marriage-minded intent. Bumble/Hinge-style swiping is seen as a dead end.
- **Matching (Sweet Loom-style, clarified by Priyansh):** an AI asks you questions, then finds matches for you, 3 per day. You review them and choose whether to match. A photo is shown with each profile. This replaces open-ended swiping with a small curated daily set, which also limits how many people anyone talks to at once.
- **Discovery scope:** choose one of nearby, state or country. One free scan a day, more for a fee. Picking nearby locks wider scopes for 24 hours. Global is premium.
- **Anti-ghosting (strongest thread):**
  - Reply within 24 hours or the match auto-unmatches.
  - Early version: a ghosting mark on the profile after repeat offences, affecting swipes.
  - Preferred version: positive-only. People who reply properly earn a verified tick and some free likes. No negative marking.
- **Locking:** to start talking to someone new, unmatch your current match first.
- **Chat:** possibly no in-app chat. A match hands off to Instagram or WhatsApp.
- **Format:** website as a soft launch before an app was suggested. An app was preferred; a web form or AI analysis could be a first step.
- **Sensitive preference question:** asking what you accept in a partner's past, framed as your preference, not a disclosure. Concerns: people will lie, and the question is vague.
- **Monetisation sketch:** pay to see the full profile after an AI match, 7-day trial only. Concern raised: this makes it rich-only and rich users dislike poorer ones.

Not yet captured: about 20 voice notes from that night. They hold most of the friend's side, including the business model he asked for.

## 1b. Later idea: kundli and personality-based matching (20 Dec 2026)

Source: Discord chat with the same friend. Paraphrased only.

The idea: matching based on kundli (birth chart), with an AI personality read on top.
- The user enters date of birth, birth time and place, a photo of their palm, hobbies or nature traits, and a photo of their handwriting.
- The AI reads these into a personality summary and uses it to find what it calls an exact match.
- Each candidate profile shows a percentage for how aligned they are with the user's personality.

How it connects to the rest of the research:
- Kundli matching is a normal step in Indian marriage matching, so for the marriage-minded wedge it is a recognisable, culture-fit feature. It also answers the "gotra, city, education don't match" complaint from the chat in a different way.
- It fits the question-led, AI-curated, 3-a-day idea in section 1, because the same input could feed the daily picks and the one-line reason shown with each.
- The percentage score answers "why this person?", which the review work in 3g says matters. It also adds risk: a number with no visible logic looks like the "algorithm doesn't learn, feels random" complaint, and the trust-first wedge needs the score to be explainable.

Open questions:
- How is the percentage calculated, and what does a user see about the reasoning? A hidden score invites distrust.
- Kundli, palm reading and handwriting analysis are belief-based, not proven predictors of compatibility. Decide how the app frames them (cultural, optional, for fun) and avoid claiming accuracy. The trust wedge is about being honest.
- Is it optional or core? Required palm and handwriting photos add onboarding friction and lose users who do not believe in it. A kundli-only or kundli-optional version may be a better first test.
- Privacy and law: birth details plus photos of a palm and handwriting are personal data under the DPDP Act. Needs consent, clear retention and deletion, and a check on whether handwriting or palm images count as sensitive.
- Who wants it? Test with a survey question in the waitlist, split by users who say kundli matters to them and those who do not.
- Does it widen the user pool or narrow it? It could be a strong draw for marriage-minded users and a turn-off for others.

## 1c. Pricing, referral and letter box ideas (20 Dec 2026, Discord)

Source: Discord chat with the same friend. Paraphrased only.

- **Pricing:** the question "fully paid?" was raised, then answered with a trial model: every feature is open for 7 days, then a subscription starts.
- **Referral:** bringing in another person extends your trial by 3 days, but only if that person becomes a regular user. If they do, the extension goes up to 4 days.
- **Letter box:** alongside general matching, a letter box where each person can write 1 letter a day and receive up to 3.

How it connects:
- The 7-day trial is the same "paid with a free taste" shape discussed earlier. The reviews (3g, 3d) show that users resent paying and then getting nothing, so it must be clear at the start what is free, what the trial opens, and what happens on day 8. No hidden gates.
- Tying the referral reward to the referred person staying active, not just signing up, discourages fake or throwaway referrals. It also helps the cold-start problem, because early users bring in people who actually use it.
- The letter box (1 written, 3 received a day) matches the daily-3 idea in section 1 and works against swipe fatigue and ghosting, since a letter asks for more effort than a like. Open questions: do the 3 received letters come from matched people or anyone, how are unwanted or abusive letters handled, and does a limit of 1 a day suit women who may receive many.

Open questions:
- What is the price after the trial, and is it per week or per month? Reviews show weekly pricing causes confusion and complaints.
- What happens to features after the trial ends for someone who does not pay (read-only, limited matches, nothing)?
- What does the app owe users who joined during the trial and then lose access to conversations in progress?

## 1d. Voice notes on the letter box (20 Dec 2026)

Source: three WhatsApp voice notes in Hindi, 52, 29 and 9 seconds. Transcribed locally with a speech-to-text model (language set to Hindi). **These are rough drafts: the audio is conversational Hindi mixed with English words and the model got many words wrong. Read them as hints, not quotes.** Private, keep out of public copy.

Raw draft transcripts:

- Note 1 (19:49, 52 s): "लेटर बॉक्स और लेटर बॉक्स में चार नहीं साथ टैक्ष होंगे जससे की लव, तॉर्ट्स, वेन्टिंग, सजेशन, अध्वाइज, असा होगा पुछ उसमेसे कोई भी बंद आज है, वो तीन सिलेक कर सकता है, तो जो भी उसमें सिलेक की हैं, और जब हम लिख रहे हैं" … then a cut-off fragment. The second half of this note was not recovered.
- Note 2 (19:52, 29 s): "तो इसन होगा अपने लिए और मैं किछे को रप्लाइ कर रहा हूं, किसे के लेटर पे जब मैं को लेटर आई हैं. तो उसका लेटर मेरे जो चैद भॉक्स रहता हैं जब अपने बात करते हैं, वहीए शो होगा."
- Note 3 (19:53, 9 s): "अगर तुरको स्टाटिग में फूल फ्लेज आप दिखत हो रहा है, तु तू बस यही ही आपको रप्लीकेट करके बढ़ा दे हैं, लव बट नम से."

What they most likely say (best guess, verify with the friend):
- **Letters have tags or topics,** probably around seven choices such as love, thoughts, venting, suggestion and advice. The writer picks a topic, and the recipient can choose up to three. This would make the letter box more than romantic letters: people could write about feelings or ask advice, and the 3 incoming letters might be filtered by topic.
- **A reply to a letter shows up in the chat box,** the same place where matched people talk. So a letter can lead into a chat thread, and the replying person can answer from there.
- **Note 3 is unclear.** It may be about showing a full profile at the start and Lovbuds as the name, but the draft is too garbled to rely on.

What this changes in 1c: it partly answers the open questions. The letter box looks like it has topics and feeds into chat. It still does not say who the 3 incoming letters come from, whether letters are anonymous, or how abuse is handled. Ask the friend, or re-record the notes in a quieter setting, or send them as text.

## 1e. Letter box: the friend's answers (20 Dec 2026)

Source: the friend's voice notes (eight, 20:46 to 20:52), given as a clean Hindi text by Priyansh. This replaces the garbled drafts in 1d where they disagree. Paraphrased; keep out of public copy.

How the letter box works, as described:
- **Seven tags.** Each user picks up to 3 of the 7 tags for the kinds of letters they want to receive (examples: love, thought, venting; earlier drafts also mention suggestion and advice).
- **Writing.** A user writes a letter and picks one tag for it from the same 7.
- **Delivery.** The letter goes at random to people who chose that tag. It is not gender-specific: it goes to anyone on the app, whatever their gender identity.
- **24-hour life.** A letter stays on a recipient's profile for 24 hours. They can reply, give advice or just respond however they like. If they do not reply, the letter leaves that profile after 24 hours and goes to someone else, so it keeps circulating.
- **Receiving works the same way.** Letters on tags you chose come to you for 24 hours, and you choose whether to answer.
- **A reply starts a conversation.** If the recipient replies, both continue. If not, the letter simply passes on.
- **Letters are separate from matchmaking.** The idea is compared to Bumble having separate friend and date modes: you can talk in general terms through letters, and letters have nothing to do with match-making.
- **Day 4 choice.** After 4 days of talking by letter, both people get two options: **match** (go the dating route) or **connect as a friend**.

How this answers the seven open questions from 1c:
1. Who gets your letter: random people who picked the same tag, any gender, for 24 hours.
2. Where the incoming letters come from: the same pool, by tag. Not tied to the daily 3 matches.
3. Linked to the daily 3 matches: no, they are separate until day 4.
4. Anonymous or profile-linked: not stated. Still open.
5. After a letter: reply starts a conversation, then the day-4 match-or-friend choice.
6. Free or paid: not stated. Still open.
7. Abuse handling: not stated. Still open, and it matters more now (see below).

What this means (my read, to check with the friend):
- The letter box is really a **second product layer**: an open, tag-based way to meet people that is not dating by itself, followed by an optional step to match or stay friends. It lowers the pressure of matching and gives people a way to start talking before choosing someone.
- **Safety and moderation:** random delivery to every gender means people can receive unwanted or abusive letters, and women are the likelier targets. Play's rules for user-generated content need an in-app report, blocking and moderation. Minors must be kept out (age gating). A report button on every letter and filters on who can send to whom (for example verified users only) are likely needed.
- **Cold start:** a letter that circulates at random needs enough users per tag to feel alive. In a small launch community a letter may reach very few people.
- **Fit with the reviews:** letters ask for effort, which could reduce low-effort, ghost-prone matching. The 24-hour expiry and 4-day gate are time rules to test, because reviews complain about rules that kill matches.
- **Intent decision:** it softens the "marriage-minded vs general dating" question. Lovbuds would be both a place to talk (letters, friend or date) and a place to match.

Not transcribed: the eight audio files attached by Priyansh. Their content came from the text, so no transcription was done.

## 2. Lived pain points (Feb–Oct 2026 chat, ~250 relevant messages)

Anecdotal. Two friends, one chat. Use as hypotheses.

- **No matches** is the main complaint, even with a second account. A male-side supply problem.
- **Pay-to-see-likes feels like a trap.** Small Bumble payments (about ₹180–400) for a boost or to see likes, followed by ghosting. The fear is paying and still being ghosted.
- **Ghosting and tactical unmatching** are routine.
- **Profiles do not predict the date.** Photos and bios mismatch the person.
- **India-specific compatibility signals** (gotra, city, education) are expected and ignored by swipe apps.
- **Dating costs money,** and lacking money or a car feels like a gate to a second date.
- **Cross-app wandering:** AI matchmaking app, a matrimony site, international apps, all tried because the main apps did not work.
- **Singles are plentiful offline** (most of the circle is single), yet apps feel empty. Live dating events came up.

## 3. Market scan (first pass, 2026-12-19)

Mostly blogs and vendor reports. Verify against Match Group and Bumble Inc. filings before relying on any number.

- Hinge is growing (one source: Q3 2026 direct revenue +19% to $220.6M, payers +23%). Tinder payers and Bumble revenue and downloads are falling. Dating fatigue and niche or intentional apps are the trend.
- India: Hinge reportedly its second-largest market by downloads. Aisle is owned by Info Edge (Jeevansaathi). TrulyMadly says over half its new users come from tier-2 and tier-3 towns. No reliable recent India revenue or user data found. One vendor puts India's dating app market at about $0.78B in 2025.
- **Google Play rules:** dating apps must self-certify to the Child Safety Standards (public child-safety page, in-app reporting, named contact). Since November 2025, apps whose core feature is dating must use Play Console tools to block minors. Compensated or "sugar" dating is banned. Read the full policy pages before relying on this summary.
- **Cold start:** sources agree on density in one small community. Launch in one city or community, use events or an existing audience, do not rely on paid ads. Examples: Haystack (events plus an Instagram audience), Bindr (250k+ users). Counter-example: a solo founder with near-zero sign-ups after a Product Hunt launch. No hard CPI data found.

> **Scope rule (decided by Priyansh, 2026-12-19):** only legitimate, product-side complaints count. Billing mistakes such as auto-pay left on, and complaints like "I get no matches", are user-side and are excluded. What counts: problems with how matching works, such as ignored preferences, irrelevant or repeated profiles, fake or inactive profiles in the pool, likes that turn out not to be real, and rules that kill matches. Sections 3b to 3f below were written before this rule and mix both kinds. The filtered view is section 3g and is the one to rely on.

## 3b. App complaints (web search, 2026-12-19)

Secondary sources only (Trustpilot, ConsumerAffairs, App Store listings, review-analysis blogs). No Google Play reviews and almost nothing India-specific came back, so treat these as global patterns. A direct Play Store review pull is still to do.

- **Bumble:** likes locked behind Premium. Reviewers say buying Premium did not help or even reduced matches. Matches stop replying or disappear (24h rule), premium features not honoured, bans without reason, bots steering people to other platforms. India has an official grievance officer for billing and account disputes.
- **Hinge:** fake, inactive or bot profiles are the top theme. Also bans without explanation, subscription paid but not activated, limited matches, poor support. India-specific: waitlist, screenshot protection and profile verification were added.
- **Aisle:** thin data. Trustpilot about 2.5 out of 5. Paid tiers (Plus, Premium, Concierge) are a recurring confusion in Indian-app guides, where buying Premium does not unlock what users expected. The slow, intent-first pace is read by swipe-app users as broken.
- **TrulyMadly:** about 3.0 out of 5 on one captured page. Fake or bot profiles despite verification, "see who liked you" reported as dysfunctional or needing more payments, bugs, deleting the account loses matches, chats and the subscription.
- **Cross-app themes:** paying and still not getting matches, silent unmatching and vanishing conversations, fake profiles even with verification, unclear what each tier gives.

What this means for the wedges:
- The anti-ghosting reputation idea (section 5, wedge 1) is supported by the "conversations just disappear" complaint.
- Pay-after-match carries risk, because "paid and nothing changed" is the most repeated paywall complaint.
- A clear, flat price with no feature-tier confusion is a possible contrast with Aisle and Bumble.
- Verification is a must-have, and still failed for Hinge and TrulyMadly, so how it is done matters.

## 3c. Play Store reviews, India (pulled 2026-12-19)

Method: the newest 2,000 reviews per app from the India Play Store (English), using `google-play-scraper`. Raw data and script are in `../data/play-reviews/`. Percentages are the share of 1–2 star reviews that match a keyword pattern. Patterns overlap and are crude (for example "premium" and "paid" also catch non-complaints), so read them as rough rank, not exact counts. Windows differ: Tinder covers about one month, Aisle about ten.

| App | Rating of newest 2,000 | 1–2 star reviews | Pay / premium / see-likes | Fake / bot / scam / inactive | Bans | Support / refund | Ghosting / unmatch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Bumble | 68% are 1–2 star | 1,352 | 30% | 15% | 6% | 7% | 1.5% |
| Hinge | 68% | 1,355 | 21% | 11% | 13% | 5% | 3% |
| Aisle | 44% | 888 | 37% | 34% | 2% | 4% | 1% |
| TrulyMadly | 56% | 1,127 | 42% | 44% | 4% | 6% | under 1% |
| Tinder | 48% | 967 | not broken down | not broken down | not broken down | not broken down | not broken down |

Tinder was pulled but only run through the first, broader keyword set (paywall 37%, fake 25%, ghosting 2%), so it is left out of this table.

**Correction (see 3d):** the "Pay / premium / see-likes" column above is inflated, because the pattern matched any mention of "premium" or "paid". With tighter patterns, reviews that actually complain about being gated behind payment are about 7–12% on every app. The bigger money complaint is "paid and got nothing, or it felt like a scam" (10–30%). The fake-profile figures hold roughly (Aisle 21%, TrulyMadly 29% on the tighter pattern).

What stands out:
- **Money and fakes dominate the angry reviews in India.** Aisle and TrulyMadly, the Indian-made apps, are the worst on both. Typical complaints: paid and got no value, cannot message or see likes without premium, matches who push for meetups or payments, and profiles that look like scammers or sellers.
- **Reviewers accuse Aisle of showing fake likes to sell Premium.** This is the users' claim, not verified.
- **Bumble:** pay-to-see-likes and the 3-day match expiry come up. Several people report banned accounts and support they could not reach because they could not log in.
- **Hinge:** bans and removed chats are a bigger theme than elsewhere. Others describe months of no matches and inactive profiles.
- **Ghosting is rarely named in one- and two-star reviews (about 1–3%).** People feel it, as the chat shows, but they blame payment and fakes when they rate the app. It may also be seen as other people's behaviour, not the app's fault.
- **TrulyMadly:** auto-pay and refund complaints, and "everything is paid".

Implications:
- The loudest, most measurable pain is "paid but got nothing" plus fake profiles, not ghosting alone. Anti-ghosting reputation stays interesting as a differentiator, but the pitch should lead with real, verified people and a price with no hidden gates.
- Pay-to-see-likes is the single clearest thing not to copy.
- Clear, upfront pricing and easy refunds are an opening, because billing complaints are common.
- A small daily set of 3 matches may help, but it must not look like a paywall in disguise.
- Verification is claimed by every app and still fails. How verification is done is a design question to research further.

## 3d. Play reviews, deeper read (2026-12-19)

Same data as 3c, re-run with 14 tighter theme patterns, then read a sample of reviews per theme. Share of 1–2 star reviews:

| Theme | Bumble | Hinge | Aisle | TrulyMadly | Tinder |
| --- | --- | --- | --- | --- | --- |
| Paid and got nothing, or scam / waste | 11% | 10% | 25% | 30% | 14% |
| Fake profiles | 9% | 6% | 21% | 29% | 14% |
| Gated behind payment (see likes, message) | 12% | 7% | 12% | 9% | 10% |
| Bans and lockouts | 4% | 13% | 2% | 2% | 9% |
| Billing, refund, auto-pay | 3% | 2% | 3% | 6% | 2% |
| Scam solicitation (sex work, Telegram, menus) | 0% | 0% | 1% | 6% | 2% |
| Gender mentioned | 9% | 8% | 7% | 6% | 6% |
| Ghosting, unmatch | 2% | 3% | 1% | 1% | 1% |
| No matches | 3% | 4% | 3% | 1% | 3% |
| Verification or selfie | 5% | 4% | 2% | 3% | 7% |

**What the sampled reviews say**
- **Bait and switch around likes (Aisle, Bumble, TrulyMadly).** The most vivid complaint: a "someone liked you" notice appears, the user pays, and the like is gone. Others say they got plenty of likes while unsubscribed and almost none once they paid, which they read as manipulation. Users cannot tell whether likes are real, and that distrust is the product problem.
- **Aisle:** messages cannot be sent first without paying, women are required to message first (men complain nobody does), limited swipes, and a weekly price noted at about ₹350. Some say messages disappear after subscribing.
- **India-specific scams (Aisle, TrulyMadly):** matches steering to Telegram or asking for a UPI ID, and dates at bars or cafes that turn out to be commission setups with huge bills (one review names an area of Hyderabad). TrulyMadly reviewers describe reporting 20+ fake profiles with no action.
- **Hinge:** bans with no stated reason, appeals denied instantly, no refund on a paid subscription, and match prompts that push you to move off the app or unmatch after two days. One woman reviewer calls that unsafe.
- **Bumble:** support is chat-bot only and there is no way to file a direct report, plus likes capped per day and a hard 3-day match expiry that kills slow conversations.
- **Algorithm distrust is common** (Bumble, Hinge): discovery feels random or the opposite of what you want, and "no one nearby" appears in a metro area.
- **Ghosting stays rare as a named complaint** (1–3%), even after the tighter pass.

**What people praise (4–5 star)**
- Aisle's positive reviews repeat "genuine" and "real" people, "found my partner" and "no scam". TrulyMadly's repeat "genuine" too but also contain "fake". Most 4–5 star text is short ("super", "awesome", "thank you"), so it carries little detail. One Bumble reviewer alleges relatives and bots post 5-star reviews.
- Praise is for trust and outcome, not features. The promise to beat is: real people, a real partner, no scam.

**What this changes**
- The sharpest wedge is **trust**: verified people, likes that are provably real, and no bait-and-switch. Ghosting reputation fits underneath that as proof of good behaviour, not the lead pitch.
- Do not gate "who liked you" or the first message behind payment. If anything is paid, say exactly what it unlocks, and make refunds simple.
- Design for the India scams: block off-platform redirects early, flag payment or UPI requests in chat, and avoid pushing first dates to commercial venues. A built-in safe-meeting prompt is an opening.
- A transparent AI explanation of why each of the 3 daily matches was picked would answer the algorithm distrust.
- A real human way to report and appeal is a gap on Bumble and Hinge.

Limits: keyword rules are still crude, the newest-2,000 sample is skewed toward recent bad experiences, and English-only reviews miss Hindi and regional ones. The 1–2 star share is high on every app (44–68%), so these samples over-represent complaints.

## 3e. Hindi reviews, competitors, verification and law (2026-12-19)

**Hindi Play reviews.** Few exist. About 90 Devanagari reviews across TrulyMadly, Aisle and Bumble (files `rev_hi_*.json`, not copied into the project yet). The Hindi TrulyMadly ones are mostly billing: auto-pay left on by mistake, ₹599 deducted twice, demands for a refund and threats of a cybercrime complaint. One Aisle reviewer says selfie verification is impossible to complete and that the Concierge tier gave no benefit. A Bumble reviewer says it shows only men's photos and that women do not reply within 24 hours. This repeats the English finding: billing clarity and verification UX matter, and complaints are about the money going wrong more than the matching.

**Curated-daily and AI matchmaker competitors** (listicles and company claims only; no independent retention data found):
- Coffee Meets Bagel: a curated daily batch (reported as about 21 profiles, delivered around noon) with an in-app currency for extras.
- Hinge's AI-assisted matching, company-claimed to lift matches and contact exchanges by about 15% and second-date rates; these are Hinge's own numbers.
- Amata (AI concierge that also books dates), Keeper (marriage-minded AI matchmaker), Sitch (human plus AI, big cities only).
- So "a few curated matches a day, chosen by AI" is not new. The gap, per the reviews, is trust and India fit, not the mechanism.

**Verification.**
- Tinder made face verification mandatory for new users in India (Oct 2025), so verification is becoming table stakes.
- Vendor pricing found, all from vendor marketing pages: roughly $0.15 per member for a selfie liveness plus face-match badge, about $0.25 for an Aadhaar lookup (which proves data, not presence), and about $0.33 for a full bundle. Aadhaar can be checked via OTP or DigiLocker.
- A liveness selfie is needed to tie the account to a real person. Get quotes from several vendors before budgeting. Aadhaar use carries heavier consent obligations.

**India law, first pass** (secondary sources, verify with a lawyer):
- The DPDP Act requires consent before collecting or processing personal data and nudges apps toward clear retention and deletion policies.
- The DPDP rules appear to have been notified in November 2025 per one source, while others still describe drafts. Check the official notification.
- Age gating: no single method is mandated; platforms need "appropriate" measures, and no minors should be in adult dating pools. This lines up with Google Play's requirement to block minors for dating apps.
- Not covered by the search: IT Rules intermediary duties and the grievance officer requirement. Bumble's India page already shows a grievance officer, so expect to need one.

## 3f. Economics, women's side and gender ratio (2026-12-19)

Mostly dated or company-sourced figures. Use as rough shape only.

**Gender ratio (the supply problem)**
- A 2018 Woo survey of 20,000 urban Indians found 74% men and 26% women among dating app users. Industry people in 2021 described some apps as 80–90% men.
- Men's main complaint is too few profiles to match with. Women's main complaint is being flooded with attention. This matches the chat and the Bumble review where a man says women do not reply within 24 hours.
- One app (Thrill) let women vote on men before men could match. Worth studying as a mechanism.

**Women's experience (the app only works if they stay)**
- A 2025 academic paper on Indian women's use says catfishing, stalking, harassment and abuse are real risks, and some women withdraw from dating platforms. A 2025 interview study of 23 Bumble users in India finds the app's safety features are not fully embraced or trusted.
- Women are reluctant to report matches for fear of retaliation, and official data on harassment on dating apps barely exists.
- Company surveys (Bumble, Woo, QuackQuack) give figures such as 83% of women experiencing some online harassment and 70% wary of sharing personal data. One survey says 78% of women met fake profiles on matchmaking apps and about 82% would feel safer with government ID verification. These are commercial surveys with unclear methods.
- Dating-related scams and extortion rings targeting men are also reported, including a gang using fake profiles across Tinder, Bumble, Hinge, Happn and Aisle.

**Money**
- Conversion: TrulyMadly has said about 3% of users pay, and about 3–3.5% of free users convert after 30 days. Hinge says fewer than 15% of global monthly users pay. One citing Redseer says 5–15% of monthly users upgrade in India, linked to high acquisition cost and low lifetime value. These are older or secondhand.
- Pricing: TrulyMadly packs started at ₹599 and went up to ₹3,200 in an older report. Aisle sells invites and weekly or tiered plans (reviewers mention about ₹350 a week, unverified). No current official price list found.
- Older ARPU figure: about $2.78 per user in India, from a 2020 Statista-based article. Stale.
- Acquisition: dating CPI benchmarks are about $2.65 (global, 2022 Liftoff) and $3.92 (US Android, AppsFlyer 2023). A Southeast Asia dating figure is $0.42. No India figure found; AppsFlyer has an Indian subcontinent dating page worth checking directly.
- Retention: Adjust's dating data shows day-1 about 24%, day-7 about 11%, day-30 about 5% in 2024. A vendor blog gives wider ranges.

**What it implies**
- Gender balance is the central risk. Plan to launch to one side first or in one community where women are already present, with safety and verification visible before anyone signs up.
- Women's trust is the scarce resource: easy reporting without retaliation, hidden or limited profile visibility, and ID or selfie verification, which a large share say they want.
- With about 3% paying and low retention, paid acquisition rarely pays back in India. Community and word-of-mouth are the realistic channel.
- A price under about ₹600 a month with no hidden gates fits the complaints. Test price points in the waitlist survey instead of guessing.

## 3g. Matching-quality complaints only (filtered, 2026-12-19)

Applies the scope rule at the top of section 3. Data: the same 2,000 newest India Play reviews per app, 1–3 star only, excluding any review that mentions auto-pay, refunds or being charged, and not counting "no matches" or own-account bans. Eight matching themes with keyword patterns, then a read of samples. Patterns are noisy (a word like "suggest" also catches "I suggest you don't download"), so use the figures as a rough rank.

Share of 1–3 star reviews that raise a matching-quality problem: Bumble 18%, Hinge 17%, Aisle 27%, TrulyMadly 29%, Tinder 21%.

| Matching problem | Bumble | Hinge | Aisle | TrulyMadly | Tinder |
| --- | --- | --- | --- | --- | --- |
| Fake or inactive profiles in the pool | 8.3% | 6.5% | 20.1% | 26.5% | 13.5% |
| Irrelevant or random suggestions, algorithm does not learn | 4.3% | 6.8% | 4.3% | 2.9% | 2.9% |
| Rules that kill matches (expiry, who messages first, like caps) | 3.4% | 1.4% | 1.5% | 0.8% | 1.5% |
| "Likes" or matches that turn out not to be real or vanish | 1.5% | 0.8% | 2.8% | 3.2% | 2.5% |
| Repeats the same profiles, or pool runs out | 1.5% | 0.6% | 1.4% | 0.4% | 1.1% |
| Ignores preferences or filters (location, gender, criteria) | 1.4% | 1.0% | 0.5% | 0.4% | 1.2% |
| Profiles with no depth to talk about | 1.0% | 1.1% | 0.5% | 0.3% | 0.8% |
| Mostly one gender or type shown | 0.5% | 0.5% | 0.3% | 0.1% | 0.6% |

**What the legitimate complaints look like**
- **The pool is not real.** The dominant matching problem everywhere, and by far the largest on the Indian apps (Aisle about 20%, TrulyMadly about 27%). Fake profiles, inactive profiles and profiles that push you to Telegram or WhatsApp. A good match is worthless if the person is not real or not there.
- **Stated criteria are ignored.** An Aisle user who set a specific community and surname preference says every login still showed wrong matches. Hinge users report the wrong gender or far-away countries regardless of settings. A Tinder user reports profiles that claim to be 7 miles away but are thousands of kilometres away.
- **The algorithm does not learn.** Users say that after dozens of likes the suggestions have no relation to what they liked. "Recommended" profiles feel random.
- **Repeats and small pools.** The same profiles come back after a swipe, or the app says "no more people" with sensible settings. For a new app with a small pool this will happen to us first.
- **Rules that kill matches.** A 3-day expiry on Bumble ends slow conversations, Hinge shortened its window to hours, and some apps push people off-platform or to unmatch too early. On Aisle, being unable to message first without paying means a match goes nowhere.
- **Likes that are not real.** Aisle and TrulyMadly users describe a blurred or fake "someone liked you" that disappears after paying. A user cannot tell if a like is real. This is a product-honesty problem, not a user mistake.

**What this means for our matching (design requirements)**
1. **Make every profile real.** Verification and active-user checks come first. Show only active people, and be open about it.
2. **Honour stated criteria exactly and show it.** Community, language, location, age and orientation are hard filters. Say which of your criteria each match meets.
3. **Make the daily 3 explainable.** One line on why this person, tied to the answers you gave, so the algorithm does not feel random.
4. **Never show the same person twice** unless the person asks.
5. **Match windows that fit real life.** Longer expiry, or a visible "still interested" nudge, not a short hard cutoff.
6. **No fake or teaser likes.** If a like is shown, it is real and can be opened. Anything paid must be described before payment.
7. **Small-pool honesty:** with a small pool, show fewer than 3 matches rather than padding with weak or fake ones, and tell the user why.

Limits: keyword matching still over- and under-counts, English only, newest 2,000 reviews, 1–3 star only.

## 4. Fit for a small, lean launch

- A dating app has no solo value: it needs people on both sides before it is useful. It is a two-sided marketplace with moderation, safety and Play policy burden.
- A general dating app does not suit a small, lean launch. It needs a niche or a city plus a distribution advantage.
- Validation can still run before building: a landing page and a waitlist per city or community, with signup counts as pass criteria.

## 5. Candidate wedges

1. **Anti-ghosting with positive reputation.** Maps directly to the lived pain. Needs testing with real users on both sides.
2. **Intent-first, India-first matching** (marriage-minded, compatibility filters, AI-assisted).
3. **Event-led local density,** matching the offline-singles observation.
4. **No paywall on seeing who liked you,** as a positioning contrast with Bumble and Hinge.

## 5b. Name brainstorm (2026-12-19)

Direction set by Priyansh: classy and modern. Hindi names (Sach, Subah, Asli, Aitbaar and similar) were rejected as cliché. Criteria: short, elegant, easy to say worldwide, points at trust or real people or the daily-three ritual, and not already a dating app in the India Play Store.

| Name | Meaning | Why | Checks |
| --- | --- | --- | --- |
| **Verity** | truth, a true statement | Trust is the wedge. Classy, timeless | Two apps named Verity exist on Play (not dating). `verity.app` shows no DNS records. `.com`, `.in` taken. Domains like `veritylove.com` show none |
| **Sorel** | soft sound, reads as a name | Modern, quiet, a brand not a word | No dating app. `.app` and several `get`/`try`/`join` variants show no DNS records, `.com` taken |
| **Aurelle** | from "golden" | Luxe, feminine-leaning, memorable | No dating app (a stylist and a period tracker use close names). `getaurelle.app`, `aurelleapp.com` show none |
| **Troth** | an old word for a pledge or promise of truth | Means commitment and trust, distinctive, five letters | Finance and insurance apps use it. `gettroth.app` shows none |
| **Cadence** | rhythm | Fits the daily-three rhythm | No dating app, but its domains and variants are all taken |
| Marlow, Linden | soft human-sounding names | Warm, modern | No dating app, plain domains taken |

Later checks (Priyansh rejected the first list; these came from a "classy, modern, everyday-word" direction):
- **Porch:** no dating app on Play, but other apps carry the name, every main domain has DNS records, and the exact word belongs to a listed US home-services company (from memory, not verified). Risky.
- **Twofold:** already a dating app ("Meet Singles & Chat: TwoFold."), a couples app ("Twofold: Couple Compass") and many unrelated apps. Not ownable.
- **Supper:** no dating app on Play, but food and meal-planner apps use it (Supper: Recipes & Meal Planner, Supper: Effortless Food Log). `supper.com` is listed for sale through a broker, and `supper.app`, `.co`, `.in`, `.love` all have DNS records. `hellosupper.app`, `joinsupper.app`, `supperdating.com` and `supper.ai` show none.
- **Lantern:** a dating-safety app called "Lantern: Dating Safety" exists on Play, and "Lantern: Fast & Private VPN" is widely known. Every main domain has DNS records. Only `trylantern.app` and `hellolantern.app` show none. Too crowded.

**Full check (2026-12-20).** 47 new classy or coined names plus Loviq and Lovbuds (suggested by the friend) were each checked for domains (`.com`, `.app`, `.co`, `.in`, registry lookups where they worked), the Google Play Store (India and US) and the Apple App Store (India and US). Most names collide with apps in some category. The cleaner ones:

| Name | Play and App Store | Domains | Notes |
| --- | --- | --- | --- |
| **Mireo** | No Play app. One US iOS music app ("Mireo Audio") | `.com`, `.app` registered. `.co`, `.in`, `.io`, `get`/`try` + `.com`/`.app` free | Coined, modern, neutral. Best all-round |
| **Avouch** | Nothing in either store | `.com`, `.app`, `.ai` registered. `.co`, `.in`, `.io`, `getavouch.app` free | Means to vouch or affirm, fits the trust wedge. Archaic word |
| **Loviq** | Nothing in either store | `.com`, `.app`, `.in`, `.ai` registered. `.co`, `.io`, `getloviq.com`/`.app` free | Love plus IQ, suits the AI angle. Slightly techy |
| Lovbuds | Nothing in either store | All checked domains free | Cleanest on availability, but reads young and casual |
| Madrigal | Radio apps only | `.co`, `.in`, `.io` free, `.com`, `.app` registered | Classy and romantic. Long word; there may be a listed company by this name (from memory, unverified) |
| Aleva | A health app "Aleva" in both US stores | `.app`, `.co`, `.io` free, `.com` registered | Store conflict in the US |

Heavily crowded, avoid: Vouch, Veya, Parley, Sonnet, Liora, Tryst (a dating app), Nocturne (a dating app), Lume (a daily dating game), Valo (a love app).

"Registered" may still mean parked or for sale. No trademark search has been done, and the figures come from search results and registry lookups that sometimes failed and fell back to DNS.

**Chosen: Lovbuds (2026-12-20).** First trademark pass, web search only (not a legal clearance):
- No "Lovbuds" mark or app turned up. Close spellings exist: **LUVBUDS** (US) was filed in 2016 for internet social networking, introduction and dating services (Class 45), then abandoned in August 2018 for failure to respond. A different **LUVBUDS** mark was registered in 2021 for online smoke-shop retail (Class 35), owned by LUVBUDS PR LLC. **Lovebuds Inc.** filed in 2024 for apparel and household containers. A **LoveBuds** earbuds product exists on retail sites.
- Not checked: the Indian trade mark registry (classes 9, 42 and 45), the UK and EU registers, and whether the abandoned 2016 owner has refiled. Justia blocked direct access, so the USPTO record itself was not read.
- Risk read: the dating-class mark is dead, so it is not an obvious blocker, but the spelling is close to several others and "Lovbuds" next to "Lovebuds" could cause confusion. A lawyer or an IP India search should confirm before spending on branding.
- **Decision (2026-12-20): for now Lovbuds is hosted at `lovbuds.ganax.app`.** A standalone domain can be added later.
- Domains: none owned yet for Lovbuds. Registry lookups showed `lovbuds.com`, `.app`, `.co`, `.in`, `.io` and `.ai` as free (prices and registrar availability not confirmed). Priyansh already owns `ganax.app`, so `lovbuds.ganax.app` is the last-resort fallback and is not a real brand domain.
- Do next: register `lovbuds.com` and `.app` (and `.in`, `.co`) while free, and reserve the store name.

Already taken as dating apps: Twine, Veil, Ember, Sable, Vows. Avoid. Vesper is used by an AI companion app. Plain English words have every domain taken, so plan on a prefix (`get`, `try`, `hello`) or a `.app` variant, or a coined spelling.

Caveats: "no DNS records" is only a hint that a domain is unregistered. It can still be registered or parked, so check a registrar. No trademark search has been done (India trade mark registry, classes 9 and 45). Not checked on the Apple App Store.

## 6. Open questions

- Is 3 matches a day the right number? What happens when a pool is small and the AI runs out of good candidates (cold start)?
- How does the AI use the question answers, and how is its choice explained to users so it feels trustworthy?
- What does the friend's side say? Transcribe the voice notes.
- Who is the first community or city, and why would they join?
- Is pay-after-match viable, given the pain with paying and still being ghosted?
- Does a reputation system push away exactly the users who are the most active?
- Gender balance: how do we get enough women in the first city?
- Safety and moderation cost for a solo founder.
- App name and domain.

## 7. Next steps

- Transcribe voice notes (needs the audio files; confirm before installing a local transcriber).
- Verify market numbers against filings.
- Run a trust-focused survey question about "fake likes" and verification with real users, and interview women (not only men) about what would make them join and stay.
- Check the AppsFlyer Indian subcontinent dating benchmark page for CPI and retention.
- Study the "women vote first" mechanism (Thrill) and similar ways to balance supply.
- Get 2–3 verification vendor quotes and check the IT Rules intermediary and grievance officer duties with a lawyer.
- Find independent retention or engagement data for curated-daily apps (Coffee Meets Bagel and others) instead of listicle claims.
- Read the full Play dating-app policy pages.
- Name is Lovbuds. Run the Indian trade mark registry search, register the domains and confirm with an IP lawyer.
- Draft the Idea Brief, then a validation landing page and survey with pass criteria set in advance.

## Sources

- https://hitch.dating/dating-app-statistics-2026/
- https://techreforms.com/blog/dating-app-trends-in-2026-whats-actually-working-now
- https://www.futuremarketinsights.com/reports/online-dating-application-market
- https://www.datinggroup.in/best-dating-apps-india-2026/
- https://support.google.com/googleplay/android-developer/answer/14747720?hl=en
- https://www.skadate.com/how-to-launch-a-dating-app-in-2026-solving-the-cold-start-problem
- https://www.raftlabs.com/blog/how-to-build-a-dating-app
- https://technical.ly/startups/ai-content-marketing-startups-coldstart-bindr/
- https://inc42.com/startups/the-info-edge-effect-how-dating-app-aisles-revenue-soared-146-after-acquisition
- https://redseer.com/articles/whos-winning-in-indias-dating-matrimony-market-and-where-are-the-opportunities-for-platforms-and-investors/
- https://www.globaldatinginsights.com/from-the-web/hinge-india-second-largest-market/
