# Blackjack Table (Scrimba Refactor)

A refactored web version of the Scrimba Blackjack exercise built with HTML, CSS, and vanilla JavaScript (bundled/served with Vite)[cite: 1, 2, 3, 4]. Started as a course exercise and expanded to improve UI layout, player onboarding, and score calculation before implementing full official Blackjack rules.

## What Changed From the Exercise
- **Multi-page onboarding flow:** Separated player name entry (`index.html` + `onboarding.js`) from the table (`game.html` + `index.js`), persisting player data in `localStorage` and redirecting unauthenticated visits to `index.html`.
- **Card & score refactoring:** Replaced raw numeric draws with card objects (`label`, `suit`, `value`, `isRed`) and added dynamic Ace handling (`11` -> `1` when total exceeds `21`)[cite: 3].
- **UI & state polish:** Upgraded the felt table layout with a glassmorphic HUD, card deal animations, `tabular-nums` alignment, and `disabled` button states (`START GAME`, `NEW CARD`, `STAND`)[cite: 1, 2, 3].
- **Bug fixes:** Fixed the `function` typo in the original draw helper and guarded DOM/state transitions across pages[cite: 3].

## Project Structure
- `index.html` / `onboarding.js` — Player name entry and `localStorage` persistence
- `game.html` / `index.js` — Table UI, card rendering, Ace scoring, and turn controls
- `index.css` — Shared styling and responsive viewport setup (`images/table.png`)[cite: 1, 2, 3]
- `package.json` / `vite.config.js` — Vite configuration and scripts[cite: 4, 6]

## Run Locally
```bash
npm install
npm run dev 
