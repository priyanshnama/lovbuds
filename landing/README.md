# Lovbuds landing page

Static "coming soon" page (`index.html`, `style.css`). It collects nothing: no form, no analytics, no cookies, no external fonts or scripts (decision of 2026-12-21, see `docs/RESEARCH.md`). The wording talks about the audience and the feeling only, not how the app works.

## Deploy (Cloudflare Pages)
- Connect this repo; set **Root directory** to `landing`, no build command, output directory `.`
- Add custom domain `lovbuds.ganax.app` (DNS for `ganax.app` is changed by the owner, not by this repo)

## Preview locally
```bash
cd landing && python3 -m http.server 8080
```
