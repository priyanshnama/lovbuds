# Lovbuds landing page

Static "coming soon" page (`index.html`) and a waitlist form (`join.html`). No analytics, cookies, external fonts or scripts. The wording talks about the audience and the feeling only, not how the app works.

## Waitlist
- Questions live in `questions.js`, used by both the page and the save function.
- `functions/api/waitlist.js` saves one row per answered question (every question is optional; a repeat email is ignored).
- Storage: Cloudflare D1 database `lovbuds-waitlist`, bound to the Pages project as `DB`, table `waitlist_answers` in `../scripts/waitlist-schema.sql`. Without the binding the form says sign-ups are not open.
- Spam protection is a hidden trap field only; there is no rate limit.
- Read entries in the Cloudflare dashboard: D1, `lovbuds-waitlist`, Console: `SELECT * FROM waitlist_answers;` (count people with `COUNT(DISTINCT email)`)

## Deploy (Cloudflare Pages)
- Connect this repo; set **Root directory** to `landing`, no build command, output directory `.`
- Add custom domain `lovbuds.ganax.app` (DNS for `ganax.app` is changed by the owner, not by this repo)

## Preview locally
```bash
cd landing && python3 -m http.server 8080   # pages only; saving the form needs Cloudflare
```
