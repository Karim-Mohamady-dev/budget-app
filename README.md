# Budget App

An original personal-budget dashboard, written from scratch in React 19 +
TypeScript + Vite + Tailwind CSS v4. All code, copy, and demo content in this
project is original.

## Honest note about the inspiration

This app was inspired by a Code & Chill Facebook reel titled **"Budget App
Animation"** (132k views). Only the title was visible — Facebook's login wall
blocked watching the video itself — so this is **not** a frame-by-frame copy
of anything. It is a faithful interpretation of the app type (a personal
budget app) in a clean modern house style: monthly budgets per category,
expense tracking, an income-vs-expenses chart, and a savings goal.

## What it does

- **Month switcher** — Sep / Oct / Nov 2026, each with its own demo data.
  Switching months changes every figure on the page.
- **Summary cards** — income, total spent, remaining, and savings rate, all
  computed live from the data (never hard-coded).
- **Budgets by category** — 8 categories (groceries, dining, transport,
  entertainment, housing, shopping, health, utilities) with a progress bar
  each. Categories that go over budget are flagged red with an "Over budget"
  badge and the amount over.
- **Income vs. expenses chart** — a data-driven SVG grouped bar chart for
  all three demo months; the selected month is highlighted. Adding or
  deleting an expense moves that month's bar.
- **Add-expense form** — category, amount, note, date. Validates input
  (category required, amount must be greater than 0) and updates totals,
  progress bars, the chart, and the transaction list immediately.
- **Transactions list** — every expense for the selected month, newest
  first, with a delete button. Deleting updates all totals live.
- **Savings goal** — progress bar toward the monthly goal, plus an "Add to
  savings" action that updates progress and the savings rate.
- **Bilingual EN / عربي** — a language toggle switches the whole UI to
  Arabic with RTL layout; the choice is saved in `localStorage` under
  `budget-app-lang`.
- **Reset demo data** — restores the original demo figures for all months.

## Demo data

All income, budgets, transactions, and savings figures are **sample/demo
content**. The footer labels the page as demo data. Expenses and savings
additions are stored only in the visitor's own browser (`localStorage` keys
prefixed `budget-app-`: `budget-app-transactions-<month>` and
`budget-app-savings-<month>`) — nothing is sent anywhere. Currency is USD ($).

## Run it

```bash
npm run build   # tsc + vite build -> dist/
npm run dev     # local dev server
npm run preview # serve the production build
```

## Tech

- React 19, TypeScript (strict), Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Phosphor icons (`@phosphor-icons/react`)
- Hand-rolled JSON i18n (`src/i18n.ts`, `locales/en/common.json`,
  `locales/ar/common.json`) — no i18n library
