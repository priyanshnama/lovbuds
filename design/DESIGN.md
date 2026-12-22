# Lovbuds design language: rules

## 1. What Lovbuds is

An anonymous, letter-based way to meet people who understand you. It is for people aged 18 to 30 in Bangalore, especially those who have been hurt, lost trust in dating, or never dared to approach anyone. Romance is possible but is not the headline. It is not a marriage product.

**Direction: Playful Connection.** Playful outside, emotionally meaningful inside.

## 2. Principles

1. **Warm, not childish.** Soft colours and round shapes, with adult words.
2. **Play at the edges, calm at the centre.** The more personal the moment, the quieter the screen.
3. **People before photos.** Lead with words and answers. No photo appears before a match.
4. **No pressure.** No countdown tricks, streaks, guilt or fake scarcity. Saying no is as easy as saying yes.
5. **Safe by default.** Report and block are one tap from every letter and chat.
6. **Explain the why.** Any suggestion says why, using real overlap.

### How playful each kind of screen is

| Level | Screens | Allowed |
|---|---|---|
| Playful | Welcome, onboarding, empty states, waitlist, web landing | Large pastel shapes, illustration, small motion |
| Friendly | Daily picks, settings, profile, plan and payment | Pastel cards and tags, no large art |
| Calm | Reading and writing letters, chat, day-4 choice, report, block, delete | Cream and white, plum text, no art, no decorative motion |

## 3. Name, logo, tagline

- Name in prose: **Lovbuds**. In the logo wordmark: **lovbuds**, lowercase, Poppins SemiBold.
- Ganax is the studio, never the app's name.
- Tagline: **Meet people who understand.**
- Logo: **Two voices**, a lavender speech bubble behind a peach one.

| File | Use |
|---|---|
| `logo/icon.svg` | Default, on any light background |
| `logo/icon-square.svg` | App store and launcher icons (the platform rounds the corners) |
| `logo/bubbles.svg` | Illustration on playful screens only, never as the logo |
| `logo/mark-mono-plum.svg` | One colour on light |
| `logo/mark-mono-cream.svg` | One colour on dark |

Keep clear space of a quarter of the icon's width on all sides. Smallest size is 24 px. The wordmark sits to the right of the icon, with a gap of about a fifth of the icon's width. Do not rotate, stretch, recolour, outline or add shadows.

## 4. Colour

| Role | Token | Hex |
|---|---|---|
| Text, main buttons | `plum` | #343039 |
| Background | `cream` | #FFF8EF |
| Letters and writing | `lavender` | #C9B8F5 |
| Daily picks and people | `peach` | #FFBFA8 |
| Tags and highlights | `butter` | #F8DE83 |
| Intent, safety, success | `mint` | #B8D9C1 |

- Pastels are fills, never text or thin lines on a light background.
- Text on any pastel or tint is plum.
- Large cards use the tints (`lavender-tint`, `peach-tint`, `butter-tint`). Small tags use the full pastels.
- One pastel leads a screen. Use more only where each marks a different thing, such as three daily picks.
- Roughly 70% cream and white, 20% pastel, 10% plum.
- A colour never carries meaning alone. Add words or an icon.
- **Proposed:** `error`, `error-tint`, `warning` and `field-line`.
- Light theme only. Dark mode is not designed yet; do not invent one.

## 5. Type

- **Poppins SemiBold:** headings.
- **DM Sans:** body, letters, buttons, fields. Weight 600 for button labels.
- **Fredoka Medium:** tags and small cheers only. Never headings, body or buttons.
- Sizes are in `tokens.json` under `type`. Letters are 18 px with 1.75 line height.
- Sentence case everywhere. No all-caps blocks. Nothing under 14 px.
- Lines of reading text stay under 640 px wide.

All three come from fonts.google.com; no font files are kept in the repo. Web pages link to Google Fonts. The Flutter app uses the `google_fonts` package, which downloads each font on first use and caches it, so the very first offline launch shows the system font.

## 6. Shape, space, depth, motion

- Radius: cards 28, fields 16, buttons and tags fully round.
- Spacing steps (proposed): 4, 8, 12, 16, 24, 40, 64. Screen side padding 24.
- Flat: no shadows. Separate with fill or a 1 px `line` border.
- Motion (proposed): 150 ms for feedback, 250 ms for transitions, 400 ms for a moment such as a match. Ease out, no bounce on calm screens. Respect reduce motion.
- Icons: simple line icons, 2 px stroke, round caps, 24 px. No emoji as icons. Web: `assets/icons.svg`. Flutter: the built-in rounded outline Material icons (for example `Icons.mail_outline_rounded`). Draw a missing one in the same style and add it to the sprite.
- Illustration: flat overlapping shapes in the pastels, built from the two bubbles. No stock photos of couples, no hearts as decoration, no faces on shapes.

## 7. Components

| Component | Rules |
|---|---|
| Main button | Plum fill, cream label, 52 px high, full pill. One per screen |
| Second button | White fill, 2 px plum border |
| Text button | No fill, plum 600. For "Let it pass" and similar |
| Card | 28 px radius, white with `line` border, or a tint with no border |
| Letter | White card, 18 px body, sender handle and tag above, no art |
| Daily pick | Tint card: handle, one-line reason from real answers, intent tag in mint, one or two interest tags |
| Tag | Fredoka 14, pastel fill, pill. Letter tags butter, intent mint |
| Field | White, 1 px `field-line` border, 16 px radius, visible label above, 2 px plum when focused |
| Error | `error` text plus an icon, under the field, saying what to do |
| Empty state | One shape, one plain sentence, one next step |

Every control needs default, pressed, disabled and focused states. Disabled is 40% opacity and is never the only explanation.

Navigation: a back button and centred title on inner screens, with report on the right where another person's words show. Main tabs are Letters, Today and Chats (proposed). Sheets come from the bottom for report and block. Chat: their messages white on the left, yours lavender tint on the right. Choices are full-width rows with a plum border when selected. All of these are drawn in `examples/`.

Settings and lists use full-width rows and need no main button. Destructive actions are the last item, as red text on the screen and a red button only inside a confirmation sheet, where the safe choice comes first. `error` is for failures and destructive actions only. Notices always carry an icon.

Every screen that waits or can fail needs both states: a spinner with a plain sentence, and a failure that says what to do next (`examples/states.html`). Camera steps use an oval frame, one instruction and a way out.

"One main action" means at most one. Opening a delete confirmation from settings switches to the calm level.

## 8. Layout

**App (Android and iOS, Flutter).** Single column. Heading at the top, content, then the main action at the bottom within thumb reach. Touch targets at least 44 px. Respect safe areas and large text settings.

**Web.** Content up to 1120 px wide, reading text up to 640 px. Stack to one column under 720 px. Cream page, generous space, one pastel section at a time. The same tokens, logo and voice as the app.

## 9. Voice

Plain, warm, adult. Short sentences. Talk to "you". Invite, do not push.

| Say | Not |
|---|---|
| Write back | Slide in |
| Let it pass | Reject |
| Today's three | Your hot matches |
| No one new today. A letter might find someone. | Oops! Nothing here |
| Come as you are | Find love now |

Rules that must not be broken:

- First screens and public pages avoid "dating" and "find love".
- A man on the waitlist is never told the wait depends on women, and never shown an invented queue position.
- A short day of picks is never padded or presented as more than it is.
- Public web pages describe the audience and the feeling, not how letters and picks work. The only personal data collected is what the `/join` waitlist form asks for, with its consent box.
- Private chat or voice-note content never appears in any copy.
- Handles are shown, never real names, until a match.

## 10. Accessibility

- Text contrast at least 4.5:1; field borders and icons 3:1. `build.py` checks the token pairs.
- Label every icon-only button. Keep a visible focus ring (2 px plum).
- Layouts survive 200% text size without cutting text.

## 11. Checklist for anything new

- [ ] Which playfulness level is this screen, and does it stay inside it?
- [ ] Only token colours, fonts, radii and spacing?
- [ ] One main action?
- [ ] Plum text on pastels, no pastel text?
- [ ] Copy follows section 9?
- [ ] Report and block present, if it shows another person's words?
- [ ] Empty, loading and error states designed?
- [ ] Reads well at 390 px wide and with large text?

## 12. Not decided yet

Error and warning colours, spacing and motion scales, dark mode, illustration artwork, sound and haptics, trade mark check for the name and logo.

## Change log

- 2026-12-22: added reference screens, component sheet, form and navigation styles, icons and image assets (proposed until reviewed).
- 2026-12-22: first version. Direction, logo, tagline, colour roles, type and corner radii approved.
