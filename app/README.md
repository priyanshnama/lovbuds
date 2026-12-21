# Lovbuds app

Flutter app for Android and iOS. It only shows the name for now. Product decisions are in `../docs/FEATURES.md` and `../docs/RESEARCH.md`.

## Environments

Two environments, never mixed: **dev** (test data, its own Supabase project, installs next to prod as "Lovbuds Dev" with a DEV ribbon) and **prod** (real users).

| | dev | prod |
|---|---|---|
| App ID (Android and iOS) | `app.ganax.lovbuds.dev` | `app.ganax.lovbuds` |
| App name | Lovbuds Dev | Lovbuds |
| Config file | `config/dev.json` | `config/prod.json` |

Setup once: copy `config/dev.example.json` to `config/dev.json` and `config/prod.example.json` to `config/prod.json`, then fill in each Supabase project's address and public key. The real files are git-ignored. A prod build with missing values refuses to start.

```bash
flutter pub get
flutter analyze && flutter test

# run dev
flutter run --flavor dev --dart-define-from-file=config/dev.json

# build prod
flutter build appbundle --flavor prod --dart-define-from-file=config/prod.json   # Android
flutter build ipa --flavor prod --dart-define-from-file=config/prod.json         # iOS
```

Always pass `--flavor`; a build without it fails. Flavors live in `android/app/build.gradle.kts` (product flavors) and the iOS `dev` and `prod` schemes (build configurations `Debug-dev`, `Release-prod` and so on). Use separate keys per environment for AI, SMS, selfie checks and push notifications.
