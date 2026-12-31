# Expense-Tracker
An expense tracker that logs expenses by category and shows monthly charts.

## Requirements

1. Users can log expenses and attach categories.
2. Users can filter expenses by categories.
3. Users can see charts related to their expenses.

## Stack

- [Vite](https://vite.dev) + React + TypeScript
- [Recharts](https://recharts.org) for charts
- [Vitest](https://vitest.dev) + Testing Library for tests
- Data is stored in the browser's `localStorage` behind the `ExpenseRepository`
  interface (`src/lib/storage.ts`), so a backend API can replace it later.

## Getting started

```bash
npm install
npm run dev        # start the dev server
npm test           # run tests once
npm run typecheck  # type-check
npm run build      # production build
```

## Project layout

```
src/
  types/expense.ts          Expense and Category models
  lib/storage.ts            persistence (localStorage repository)
  lib/money.ts              currency parsing/formatting (amounts kept in cents)
  lib/defaultCategories.ts  seed categories
  features/expenses/        requirement 1: log expenses with categories
  features/categories/      requirement 2: filter by category
  features/charts/          requirement 3: charts
  components/               shared UI components
```
