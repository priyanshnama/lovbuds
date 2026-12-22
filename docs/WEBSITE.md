# Lovbuds website (deployed from `landing/`)

Static "coming soon" page (`index.html`) and a waitlist form (`join.html`), following `design/DESIGN.md`. No analytics or cookies. The only outside requests are the three fonts from Google Fonts, as the design language specifies. The wording talks about the audience and the feeling only, not how the app works.

`tokens.css` is a copy of `design/build/tokens.css`, and `img/` holds copies from `design/logo` and `design/assets`, because Cloudflare deploys only this folder. Copy them again after changing the design.

## Caching
The `ganax.app` zone keeps CSS and scripts in browsers for 4 hours. After changing `style.css`, `tokens.css` or `join.js`, raise the `?v=` number where `index.html` and `join.html` link to them.

## Waitlist
- Questions live in `questions.js`, used by both the page and the save function.
- `functions/api/waitlist.js` saves the person in `signups` and one row per answered question in `signup_answers` (every question is optional; a repeat email is ignored).
- Storage: Cloudflare D1 database `lovbuds-waitlist`, bound to the Pages project as `DB`, tables in `scripts/waitlist-schema.sql`. Without the binding the form says sign-ups are not open.
- Spam protection: a hidden trap field, and 10 submission attempts an hour per network (table `rate_limits`; `DELETE FROM rate_limits;` clears it).
- Read entries in the Cloudflare dashboard: D1, `lovbuds-waitlist`, Console: `SELECT * FROM signups;` or, with answers, `SELECT * FROM signups LEFT JOIN signup_answers USING (email);`

## Deploy (Cloudflare Pages)
- Connect this repo; set **Root directory** to `landing`, no build command, output directory `.`
- Add custom domain `lovbuds.ganax.app` (DNS for `ganax.app` is changed by the owner, not by this repo)

## Preview locally
```bash
cd landing && python3 -m http.server 8080   # pages only; saving the form needs Cloudflare
```
