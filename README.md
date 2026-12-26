# 🃏 Blackjack Table

A browser Blackjack game built with HTML, CSS and vanilla JavaScript, powered by Vite. It started as a Scrimba course exercise and was refactored with a new table UI, player onboarding and smarter Ace scoring.

**▶️ [Play the live demo](https://blackjack-game-94oh.netlify.app/)**

## Features

- **Player onboarding:** enter your name, then take a seat at the table.
- **Saved player data:** `localStorage` keeps it across pages, and visitors without a name are redirected to the start page.
- **Dynamic Aces:** an Ace counts as 11, and drops to 1 if the total would exceed 21.
- **Polished table UI:** felt table, glass-style HUD, card deal animations and aligned numbers.
- **Clear game controls:** Start Game, New Card and Stand are disabled when unavailable.
- **Responsive layout:** designed for desktop and mobile.

> **Note:** full official Blackjack rules are not implemented yet.

## What Changed From the Exercise

- Split name entry and gameplay into two pages.
- Replaced raw numbers with card objects (`label`, `suit`, `value`, `isRed`).
- Added Ace handling and guarded state transitions between pages.
- Redesigned the table interface.

## Project Structure

| File | Purpose |
| --- | --- |
| `index.html`, `onboarding.js` | Name entry and saving player data |
| `game.html`, `index.js` | Table UI, cards, scoring and turn controls |
| `index.css` | Shared and responsive styles |
| `images/table.png` | Table background |
| `package.json`, `vite.config.js` | Scripts and Vite configuration |

## Run Locally

Requires [Node.js](https://nodejs.org/).

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.
