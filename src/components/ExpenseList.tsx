"use client";

import { useState } from "react";

import { formatCurrency, formatDisplayDate } from "@/lib/format";
import {
  hasValidationErrors,
  ExpenseFormErrors,
  parseAmount,
  validateExpense,
} from "@/lib/validation";
import { CurrencyCode, Expense, ExpenseFormValues, EXPENSE_CATEGORIES } from "@/types/expense";

interface ExpenseListProps {
  expenses: Expense[];
  currency: CurrencyCode;
  onUpdateExpense: (id: string, values: ExpenseFormValues) => void;
  onDeleteExpense: (id: string) => void;
}

const emptyForm: ExpenseFormValues = {
  date: "",
  amount: "",
  category: "Food",
  description: "",
};

export function ExpenseList({
  expenses,
  currency,
  onUpdateExpense,
  onDeleteExpense,
}: ExpenseListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<ExpenseFormValues>(emptyForm);
  const [errors, setErrors] = useState<ExpenseFormErrors>({});
  const [feedback, setFeedback] = useState("");

  function startEdit(expense: Expense) {
    setEditingId(expense.id);
    setEditValues({
      date: expense.date,
      amount: expense.amount.toFixed(2),
      category: expense.category,
      description: expense.description,
    });
    setErrors({});
    setFeedback("");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditValues(emptyForm);
    setErrors({});
    setFeedback("");
  }

  function handleEditChange(
    field: keyof ExpenseFormValues,
    value: ExpenseFormValues[keyof ExpenseFormValues],
  ) {
    setEditValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function saveEdit(id: string) {
    const nextErrors = validateExpense(editValues);
    setErrors(nextErrors);

    if (hasValidationErrors(nextErrors)) {
      setFeedback("Please fix the highlighted fields before saving.");
      return;
    }

    onUpdateExpense(id, {
      ...editValues,
      amount: parseAmount(editValues.amount).toFixed(2),
      description: editValues.description.trim(),
    });

    setFeedback("Expense updated.");
    setEditingId(null);
    setErrors({});
  }

  function requestDelete(id: string) {
    if (window.confirm("Delete this expense?")) {
      onDeleteExpense(id);
      if (editingId === id) {
        cancelEdit();
      }
    }
  }

  if (!expenses.length) {
    return (
      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Expenses</h2>
        </div>
        <p className="empty-state">No expenses match your current filters.</p>
      </section>
    );
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2 className="panel-title">Expenses</h2>
        <p className="panel-description">{expenses.length} record(s)</p>
      </div>

      <div className="space-y-3">
        {expenses.map((expense) => {
          const isEditing = editingId === expense.id;
          const activeValues = isEditing
            ? editValues
            : {
                date: expense.date,
                amount: expense.amount.toFixed(2),
                category: expense.category,
                description: expense.description,
              };

          return (
            <article key={expense.id} className="expense-item">
              <div className="expense-fields">
                <label className="field">
                  <span className="field-label">Date</span>
                  {isEditing ? (
                    <input
                      className="field-input"
                      type="date"
                      value={activeValues.date}
                      onChange={(event) => handleEditChange("date", event.target.value)}
                    />
                  ) : (
                    <p className="field-value">{formatDisplayDate(expense.date)}</p>
                  )}
                </label>

                <label className="field">
                  <span className="field-label">Amount</span>
                  {isEditing ? (
                    <input
                      className="field-input"
                      type="text"
                      inputMode="decimal"
                      value={activeValues.amount}
                      onChange={(event) => handleEditChange("amount", event.target.value)}
                    />
                  ) : (
                    <p className="field-value amount-value">
                      {formatCurrency(expense.amount, currency)}
                    </p>
                  )}
                </label>

                <label className="field">
                  <span className="field-label">Category</span>
                  {isEditing ? (
                    <select
                      className="field-input"
                      value={activeValues.category}
                      onChange={(event) => handleEditChange("category", event.target.value)}
                    >
                      {EXPENSE_CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <p className="field-value">{expense.category}</p>
                  )}
                </label>

                <label className="field description-field">
                  <span className="field-label">Description</span>
                  {isEditing ? (
                    <input
                      className="field-input"
                      type="text"
                      value={activeValues.description}
                      onChange={(event) =>
                        handleEditChange("description", event.target.value)
                      }
                    />
                  ) : (
                    <p className="field-value">{expense.description}</p>
                  )}
                </label>
              </div>

              {isEditing && Object.values(errors).some(Boolean) ? (
                <div className="error-grid">
                  {Object.entries(errors).map(([field, message]) =>
                    message ? (
                      <p key={field} className="field-error">
                        {message}
                      </p>
                    ) : null,
                  )}
                </div>
              ) : null}

              <div className="item-actions">
                {isEditing ? (
                  <>
                    <button
                      className="primary-button"
                      type="button"
                      onClick={() => saveEdit(expense.id)}
                    >
                      Save
                    </button>
                    <button className="secondary-button" type="button" onClick={cancelEdit}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    className="secondary-button"
                    type="button"
                    onClick={() => startEdit(expense)}
                  >
                    Edit
                  </button>
                )}

                <button
                  className="danger-button"
                  type="button"
                  onClick={() => requestDelete(expense.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {feedback ? (
        <p className={Object.values(errors).some(Boolean) ? "status-text error-text" : "status-text success-text"}>
          {feedback}
        </p>
      ) : null}
    </section>
  );
}

