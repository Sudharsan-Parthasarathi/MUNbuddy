# MUNbuddy — UNA-USA Model UN Handbook

A 100% offline React Native (Expo) app for Model United Nations delegates competing under **UNA-USA Rules of Procedure**.

## Features (v1)
- **Flow of Debate:** 8-stage UNA-USA timeline with vote thresholds, key actions, and committee scripts
- **Rules of Procedure:** Searchable & filterable UNA-USA rules (Quorum, GSL, Caucuses, Yields, Right of Reply, Amendments, Voting, Decorum)
- **Points & Motions Cheat Sheet:** All 16 Points & Motions ordered by exact UNA-USA precedence with interruptibility, second, debate, vote badges, and exact phrasing scripts
- **Sample Documents & Clauses Bank:** Annotated Position Paper, Working Paper, Draft Resolution, Friendly/Unfriendly Amendments, Written Right of Reply + 83 searchable Preambulatory & Operative Clauses (with `SC Only` badges)
- **Speaker/Caucus Timer & Quorum Calculator:** Live countdown timer with GSL/Mod/Unmod presets plus instant Simple Majority, 2/3 Supermajority, Debate Quorum, and Signatory calculator

## Run Locally
```bash
npm install
npx expo start
```
Scan the QR code with **Expo Go** on Android/iOS, or press `w` for Web.

## Build for Google Play Store (`.aab`)
```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile production
```
Upload the resulting `.aab` file to [Google Play Console](https://play.google.com/console).

## Privacy Policy
See [`docs/privacy-policy.html`](docs/privacy-policy.html) (ready to host on GitHub Pages for Google Play Store).
