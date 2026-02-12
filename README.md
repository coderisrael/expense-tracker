# Expense Tracker (Next.js 14 Demo)

Demo-quality expense tracker built with Next.js 14 App Router, TypeScript, and Tailwind CSS.

## Features

- Add, edit, and delete expenses
- Fields: `date`, `amount`, `category`, `description`
- Inline editing in the list
- Filter by date range, category, and text search
- Summary cards for total, this month, and top category
- Currency selector (USD, EUR, GBP, BRL)
- Data persistence via `localStorage`
- Seeded demo data on first load

## Categories

`Food`, `Transportation`, `Entertainment`, `Shopping`, `Bills`, `Other`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How to Test

1. Run `npm run dev` and open `http://localhost:3000`.
2. Confirm seed data appears on first load.
3. Add a new expense with a valid amount (for example `12.50`) and verify it appears.
4. Try invalid amount inputs (`-3`, `12.345`, empty) and verify validation feedback appears.
5. Edit an existing expense inline and save; verify changes persist after refresh.
6. Delete an expense and confirm the confirmation dialog appears before removal.
7. Apply filters:
   - date range
   - category
   - text query
   and verify list updates correctly.
8. Change currency and verify amount formatting updates.
9. Refresh the page and verify expenses and currency remain persisted.
10. Resize to mobile width and verify layout remains usable with no obvious UI issues.

## Notes

- Dates are handled in local timezone.
- CSV export and charting are intentionally out of this MVP.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
