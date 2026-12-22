# Lovbuds design language

The base for every Lovbuds screen, web page, email or graphic. It is written so that a person or an AI can make something new that looks and sounds like the rest of the product.

## Before making anything (AI and people)

1. Read [DESIGN.md](DESIGN.md) in full.
2. Take every colour, font, size and radius from [tokens.json](tokens.json). Web uses [build/tokens.css](build/tokens.css); Flutter uses [build/lovbuds_theme.dart](build/lovbuds_theme.dart). Never type a new hex value into a screen.
3. Open the closest page in [examples/](examples/) and follow its structure.
4. Use the logo files in [logo/](logo/). Never redraw the logo.
5. Run the checklist at the end of DESIGN.md before calling the work done.

## Files

| Path | What it holds |
|---|---|
| `DESIGN.md` | Principles, colour and type rules, components, layout, voice, accessibility |
| `tokens.json` | The only place values are defined |
| `build.py` | Generates `build/` and checks text contrast |
| `build/` | Generated CSS variables and Flutter theme. Do not edit |
| `logo/` | Icon (rounded and square) and one-colour marks |
| `examples/` | Reference pages: welcome, letter, daily picks, web page |
| `share/` | PDF summary for people without access to the project, and its source page |

## Changing the language

1. A change to a `locked` item needs Priyansh's decision. Record it with its date in [../docs/RESEARCH.md](../docs/RESEARCH.md) first.
2. Edit `tokens.json` or `DESIGN.md`.
3. Run `python3 build.py`. It stops if any text pairing fails contrast.
4. Add a line to the change log in `DESIGN.md` and commit.

Flutter note: Flutter 3.50 reports `package:flutter/material.dart` as deprecated in favour of `material_ui`. The theme file still analyses with only that notice; move it when the app project is set up.

A `proposed` value is usable now but has not been approved. `as-drawn` means it appears on the approved design canvas but was not discussed on its own.
