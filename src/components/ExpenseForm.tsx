"use client";

import { useMemo, useState } from "react";

import { todayInputDateValue } from "@/lib/date";
import {
  hasValidationErrors,
  ExpenseFormErrors,
  validateExpense,
} from "@/lib/validation";
import { ExpenseFormValues, EXPENSE_CATEGORIES } from "@/types/expense";

interface ExpenseFormProps {
  onSubmit: (values: ExpenseFormValues) => void;
}

const defaultValues = (): ExpenseFormValues => ({
  date: todayInputDateValue(),
  amount: "",
  category: "Food",
  description: "",
});

export function ExpenseForm({ onSubmit }: ExpenseFormProps) {
  const [values, setValues] = useState<ExpenseFormValues>(defaultValues);
  const [errors, setErrors] = useState<ExpenseFormErrors>({});
  const [feedback, setFeedback] = useState("");

  const hasErrors = useMemo(() => hasValidationErrors(errors), [errors]);

  function handleChange(
    field: keyof ExpenseFormValues,
    value: ExpenseFormValues[keyof ExpenseFormValues],
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setFeedback("");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateExpense(values);
    setErrors(nextErrors);

    if (hasValidationErrors(nextErrors)) {
      setFeedback("Please fix the highlighted fields.");
      return;
    }

    onSubmit({
      ...values,
      amount: values.amount.trim(),
      description: values.description.trim(),
    });

    setValues((previous) => ({
      date: previous.date || todayInputDateValue(),
      amount: "",
      category: previous.category,
      description: "",
    }));
    setFeedback("Expense added.");
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2 className="panel-title">Add Expense</h2>
        <p className="panel-description">Track spending with date, category, and notes.</p>
      </div>

      <form className="grid gap-4 md:grid-cols-4" onSubmit={handleSubmit} noValidate>
        <label className="field">
          <span className="field-label">Date</span>
          <input
            className="field-input"
            name="date"
            type="date"
            value={values.date}
            onChange={(event) => handleChange("date", event.target.value)}
            aria-invalid={Boolean(errors.date)}
          />
          {errors.date ? <span className="field-error">{errors.date}</span> : null}
        </label>

        <label className="field">
          <span className="field-label">Amount</span>
          <input
            className="field-input"
            name="amount"
            type="text"
            inputMode="decimal"
            placeholder="0.00"
            value={values.amount}
            onChange={(event) => handleChange("amount", event.target.value)}
            aria-invalid={Boolean(errors.amount)}
          />
          {errors.amount ? <span className="field-error">{errors.amount}</span> : null}
        </label>

        <label className="field">
          <span className="field-label">Category</span>
          <select
            className="field-input"
            name="category"
            value={values.category}
            onChange={(event) => handleChange("category", event.target.value)}
            aria-invalid={Boolean(errors.category)}
          >
            {EXPENSE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category ? <span className="field-error">{errors.category}</span> : null}
        </label>

        <label className="field md:col-span-4">
          <span className="field-label">Description</span>
          <input
            className="field-input"
            name="description"
            type="text"
            placeholder="What was this expense for?"
            value={values.description}
            onChange={(event) => handleChange("description", event.target.value)}
            aria-invalid={Boolean(errors.description)}
          />
          {errors.description ? (
            <span className="field-error">{errors.description}</span>
          ) : null}
        </label>

        <div className="md:col-span-4 flex flex-wrap items-center gap-3">
          <button className="primary-button" type="submit">
            Add Expense
          </button>
          {feedback ? (
            <p className={hasErrors ? "status-text error-text" : "status-text success-text"}>
              {feedback}
            </p>
          ) : null}
        </div>
      </form>
    </section>
  );
}

