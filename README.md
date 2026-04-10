# Betting Calculator

Betting Calculator is a small React application for quickly estimating the outcome of a sports bet. The app lets users enter a stake amount, set odds, choose a game type, and instantly see the expected win and profit before saving the result to a short betting history.

![Screenshot](https://github.com/Andrii-Yanchuk/betting-calculator/blob/feature/betting-calculator/src/assets/Screenshot%202026-04-09%20051751.png)

## What the app does

- Calculates the total return and net profit from a bet.
- Validates user input for bet amount, coefficient, and game type.
- Stores the latest 5 bets in local browser storage.
- Displays recent bets in a history panel.
- Visualizes profit trends with a chart built from saved bets.
- Supports light and dark theme switching.

## Main features

### Bet form

Users can enter:

- Bet amount
- Coefficient (odds)
- Game type

The form validates invalid or missing values before a bet can be saved.

### Result preview

As soon as valid values are entered, the app calculates:

- Total win
- Potential win
- Profit
- Selected game type

### Bet history

Submitted bets are saved in `localStorage`, so the recent history stays available after a page refresh. The history is limited to the latest five entries and can be cleared from the interface.

### Profit chart

The app includes a chart that plots profit values from the saved betting history, making it easy to see how recent bets compare over time.

## Tech stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Recharts
- Radix UI / shadcn-style UI components

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Run linting:

```bash
npm run lint
```

## Project purpose

This project is a simple front-end utility focused on fast bet calculations, lightweight data persistence, and a clean interface for tracking recent betting activity.
