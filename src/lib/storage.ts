import { createSeedExpenses } from "@/data/seedExpenses";
import { CurrencyCode, Expense, EXPENSE_CATEGORIES } from "@/types/expense";

const STORAGE_KEY = "expense-tracker-v1";

interface PersistedState {
  expenses: Expense[];
  currency: CurrencyCode;
}

const DEFAULT_STATE: PersistedState = {
  expenses: createSeedExpenses(),
  currency: "USD",
};

export function loadState(): PersistedState {
  if (typeof window === "undefined") {
    return DEFAULT_STATE;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return DEFAULT_STATE;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const expenses = Array.isArray(parsed.expenses)
      ? parsed.expenses.filter(isExpense)
      : DEFAULT_STATE.expenses;

    const currency = isCurrencyCode(parsed.currency)
      ? parsed.currency
      : DEFAULT_STATE.currency;

    return {
      expenses,
      currency,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveState(state: PersistedState): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function isCurrencyCode(value: unknown): value is CurrencyCode {
  return value === "USD" || value === "EUR" || value === "GBP" || value === "BRL";
}

function isExpense(value: unknown): value is Expense {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Expense;

  return (
    typeof candidate.id === "string" &&
    typeof candidate.date === "string" &&
    typeof candidate.amount === "number" &&
    Number.isFinite(candidate.amount) &&
    EXPENSE_CATEGORIES.includes(candidate.category) &&
    typeof candidate.description === "string" &&
    typeof candidate.createdAt === "string" &&
    typeof candidate.updatedAt === "string"
  );
}

