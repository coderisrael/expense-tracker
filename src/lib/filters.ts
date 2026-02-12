import { Expense, ExpenseFilters } from "@/types/expense";

export interface ExpenseSummary {
  total: number;
  monthTotal: number;
  topCategory: Expense["category"] | "None";
}

export function filterExpenses(
  expenses: Expense[],
  filters: ExpenseFilters,
): Expense[] {
  const query = filters.query.trim().toLowerCase();

  return [...expenses]
    .filter((expense) => {
      if (filters.startDate && expense.date < filters.startDate) {
        return false;
      }

      if (filters.endDate && expense.date > filters.endDate) {
        return false;
      }

      if (filters.category !== "All" && expense.category !== filters.category) {
        return false;
      }

      if (query && !expense.description.toLowerCase().includes(query)) {
        return false;
      }

      return true;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function summarizeExpenses(
  expenses: Expense[],
  now: Date = new Date(),
): ExpenseSummary {
  const month = now.getMonth();
  const year = now.getFullYear();
  const categoryTotals = new Map<Expense["category"], number>();

  let total = 0;
  let monthTotal = 0;

  for (const expense of expenses) {
    total += expense.amount;
    categoryTotals.set(
      expense.category,
      (categoryTotals.get(expense.category) ?? 0) + expense.amount,
    );

    const expenseDate = new Date(`${expense.date}T00:00:00`);
    if (expenseDate.getMonth() === month && expenseDate.getFullYear() === year) {
      monthTotal += expense.amount;
    }
  }

  let topCategory: Expense["category"] | "None" = "None";
  let highestValue = 0;

  categoryTotals.forEach((value, category) => {
    if (value > highestValue) {
      highestValue = value;
      topCategory = category;
    }
  });

  return {
    total: Number(total.toFixed(2)),
    monthTotal: Number(monthTotal.toFixed(2)),
    topCategory,
  };
}
