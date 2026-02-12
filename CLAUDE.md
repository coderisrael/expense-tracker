# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm start        # Serve production build
npm run lint     # ESLint
```

No test runner is configured. Testing is manual (see README.md for manual test steps).

## Architecture

Next.js 14 App Router, TypeScript (strict), Tailwind CSS 3.4. Fully client-side — no backend, no database, no auth.

**Path alias:** `@/*` maps to `./src/*`

### Data flow

`src/app/page.tsx` is the single container component that owns all state (expenses, filters, currency). It passes data and callbacks down to four child components via props:

- `ExpenseForm` — create new expenses
- `SummaryCards` — display totals (total, this month, top category)
- `FiltersBar` — date range, category, search, currency selector
- `ExpenseList` — display/edit/delete with inline editing

### Persistence

localStorage under key `expense-tracker-v1`. On first load or data corruption, falls back to seeded demo data from `src/data/seedExpenses.ts`. Runtime type guards (`isExpense`, `isCurrencyCode`) validate stored data before use.

### Business logic (pure functions in `src/lib/`)

- `validation.ts` — form field validation (amount regex: `/^\d+(\.\d{1,2})?$/`, description max 120 chars)
- `filters.ts` — `filterExpenses()` and `summarizeExpenses()`
- `format.ts` — currency formatting via `Intl.NumberFormat("en-US")`, date formatting
- `storage.ts` — localStorage read/write with type guards
- `date.ts` — timezone-aware date input helpers

### Types

All interfaces in `src/types/expense.ts`: `Expense`, `ExpenseCategory`, `CurrencyCode`, `ExpenseFilters`, `ExpenseSummary`.

Six categories: Food, Transportation, Entertainment, Shopping, Bills, Other. Four currencies: USD, EUR, GBP, BRL (defined in `src/constants/currency.ts`).

### Styling

CSS custom properties defined in `src/app/globals.css` with a light blue/slate theme. Components use BEM-like class names (`.panel`, `.field`, `.metric-card`, etc.) alongside Tailwind utilities. Custom fonts: Geist Sans (body), Iowan Old Style (headings), Geist Mono (numbers).

### Hydration

`page.tsx` uses a manual `hydrated` state check to avoid SSR/client localStorage mismatch. All child components are `"use client"`.
