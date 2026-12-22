# Lovbuds

Anonymous, letter-based connection app with 3 AI daily picks, for people aged 18 to 30 in Bangalore, aimed at people who were hurt or lost trust in dating. Romance is possible but not the headline. Built under **Ganax**, which is the studio (house), not the app's name. Status (2026-12-21): research and design, plus a landing page with a waitlist form. Nothing else built or validated.

## Layout
- `design/`: the design language. **Before making or changing any screen, web page or graphic, read `design/README.md` and follow it.** The current landing page and app theme predate it.
- `docs/RESEARCH.md`: research and every decision (section "Decisions so far"), with reasoning, sources and risks.
- `docs/FEATURES.md`: the features and mode of the app, v1 and later.
- `landing/`: static page plus the `/join` waitlist form and its save function, deployed from this folder. Notes in `docs/WEBSITE.md`; do not put notes or docs in `landing/`, everything there is public.
- `app/`: empty Flutter app. `scripts/`: the waitlist database schema. `supabase/`: placeholder.
- Read both docs before answering product questions. When a decision changes, update `docs/RESEARCH.md` first, then `docs/FEATURES.md`.

## Key decisions (details in docs/RESEARCH.md)
- Open to any intent (casual, relationship, not sure, just company); intent is a hard filter. Not a marriage product.
- Anonymous on screen (handle only), verified behind the scenes (phone code, age check, selfie at the match step).
- Letters free, up to 5,000 characters; AI daily picks, matching, photo reveal and chat paid. 7-day trial, then ₹299 a month, monthly only; paywall at the day-4 match step.
- Bangalore only, ages 18 to 30, open waitlist, women join freely, men admitted while men stay at 55% or less (first 5 men by founders' choice).
- Android and iOS from one codebase (Flutter). Two environments, dev and prod, with flavors, separate app IDs and separate Supabase projects (see `app/README.md`).
- Success is break-even on running costs; pitch for funding in parallel. 2027 cost estimates are assumptions, not quotes.
- Data kept; users can delete (data erased 90 days after pressing delete, cancellable by logging in) or deactivate (deleted after 180 days with no login). Founders moderate, with an AI first pass.
- The landing page has a waitlist form at `/join` (email, age, gender, 8 questions), stored in Cloudflare D1.

## Standing rules
- Ganax is the studio. Never present it as the app's name.
- Never link or compare this app to any other Ganax product.
- Private chat and voice-note content is paraphrased only and stays out of public copy, landing pages and decks. Keep the idea private until the pitch.
- When analysing app reviews, count only legitimate product-side matching complaints, not user mistakes (auto-pay left on, "I get no matches").
- App names must be classy and modern, not cliché and not Hindi.
- Transcripts of Hindi voice notes are rough; mark interpretations as interpreted.
- Work through open design questions one at a time, with a recommended answer, and record each decision with its date in `docs/RESEARCH.md`.
- Confirm before installing tools, requesting access or sending anything externally.

## Deployment
- `landing/` deploys automatically through Cloudflare Pages Git integration on every push to `main` (project `lovbuds`, root directory `landing`, no build command, output `.`), live at https://lovbuds.ganax.app (also lovbuds.pages.dev). Do not add GitHub Actions for it.
- Cloudflare reads this private repo through its GitHub app on the `priyanshnama` account; a new repo needs access granted there first.
