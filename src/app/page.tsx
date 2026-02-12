"use client";

import { useEffect, useMemo, useState } from "react";

import { ExpenseForm } from "@/components/ExpenseForm";
import { ExpenseList } from "@/components/ExpenseList";
import { FiltersBar } from "@/components/FiltersBar";
import { SummaryCards } from "@/components/SummaryCards";
import { summarizeExpenses, filterExpenses } from "@/lib/filters";
import { saveState, loadState } from "@/lib/storage";
import { parseAmount } from "@/lib/validation";
import { CurrencyCode, Expense, ExpenseFilters, ExpenseFormValues } from "@/types/expense";

const defaultFilters: ExpenseFilters = {
  startDate: "",
  endDate: "",
  category: "All",
  query: "",
};

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [filters, setFilters] = useState<ExpenseFilters>(defaultFilters);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const initialState = loadState();
    setExpenses(initialState.expenses);
    setCurrency(initialState.currency);
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    saveState({ expenses, currency });
  }, [expenses, currency, isHydrated]);

  const filteredExpenses = useMemo(
    () => filterExpenses(expenses, filters),
    [expenses, filters],
  );

  const summary = useMemo(() => summarizeExpenses(expenses), [expenses]);

  function createExpense(values: ExpenseFormValues) {
    const now = new Date().toISOString();
    const nextExpense: Expense = {
      id: createExpenseId(),
      date: values.date,
      amount: parseAmount(values.amount),
      category: values.category,
      description: values.description.trim(),
      createdAt: now,
      updatedAt: now,
    };

    setExpenses((previous) => [nextExpense, ...previous]);
  }

  function updateExpense(id: string, values: ExpenseFormValues) {
    setExpenses((previous) =>
      previous.map((expense) =>
        expense.id === id
          ? {
              ...expense,
              date: values.date,
              amount: parseAmount(values.amount),
              category: values.category,
              description: values.description.trim(),
              updatedAt: new Date().toISOString(),
            }
          : expense,
      ),
    );
  }

  function deleteExpense(id: string) {
    setExpenses((previous) => previous.filter((expense) => expense.id !== id));
  }

  return (
    <main className="page-shell">
      <div className="page-bg-orb page-bg-orb-one" />
      <div className="page-bg-orb page-bg-orb-two" />

      <div className="content-shell">
        <header className="page-header">
          <p className="eyebrow">Demo Build</p>
          <h1 className="page-title">Expense Tracker</h1>
          <p className="page-subtitle">
            Add, edit, filter, and review your spending with persistent local storage.
          </p>
        </header>

        <SummaryCards summary={summary} currency={currency} />

        <ExpenseForm onSubmit={createExpense} />

        <FiltersBar
          filters={filters}
          currency={currency}
          onFiltersChange={setFilters}
          onCurrencyChange={setCurrency}
          onResetFilters={() => setFilters(defaultFilters)}
        />

        <ExpenseList
          expenses={filteredExpenses}
          currency={currency}
          onUpdateExpense={updateExpense}
          onDeleteExpense={deleteExpense}
        />
      </div>
    </main>
  );
}

function createExpenseId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `expense-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
