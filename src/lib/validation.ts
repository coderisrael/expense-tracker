import {
  ExpenseFormValues,
  EXPENSE_CATEGORIES,
  ExpenseCategory,
} from "@/types/expense";

export type ExpenseFormErrors = Partial<Record<keyof ExpenseFormValues, string>>;

export function validateExpense(values: ExpenseFormValues): ExpenseFormErrors {
  const errors: ExpenseFormErrors = {};
  const amount = values.amount.trim();
  const description = values.description.trim();

  if (!values.date) {
    errors.date = "Date is required.";
  }

  if (!amount) {
    errors.amount = "Amount is required.";
  } else if (!/^\d+(\.\d{1,2})?$/.test(amount)) {
    errors.amount = "Use numbers with up to 2 decimals.";
  } else if (Number(amount) <= 0) {
    errors.amount = "Amount must be greater than 0.";
  }

  if (!isExpenseCategory(values.category)) {
    errors.category = "Pick a valid category.";
  }

  if (!description) {
    errors.description = "Description is required.";
  } else if (description.length > 120) {
    errors.description = "Description must be 120 characters or less.";
  }

  return errors;
}

export function hasValidationErrors(errors: ExpenseFormErrors): boolean {
  return Object.values(errors).some(Boolean);
}

export function parseAmount(value: string): number {
  return Number(Number(value.trim()).toFixed(2));
}

function isExpenseCategory(value: string): value is ExpenseCategory {
  return EXPENSE_CATEGORIES.some((category) => category === value);
}

