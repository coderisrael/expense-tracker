"use client";

import { CURRENCY_OPTIONS } from "@/constants/currency";
import { CurrencyCode, ExpenseFilters, EXPENSE_CATEGORIES } from "@/types/expense";

interface FiltersBarProps {
  filters: ExpenseFilters;
  currency: CurrencyCode;
  onFiltersChange: (filters: ExpenseFilters) => void;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onResetFilters: () => void;
}

export function FiltersBar({
  filters,
  currency,
  onFiltersChange,
  onCurrencyChange,
  onResetFilters,
}: FiltersBarProps) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2 className="panel-title">Filters</h2>
        <p className="panel-description">Refine the list and choose display currency.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        <label className="field">
          <span className="field-label">Start Date</span>
          <input
            className="field-input"
            type="date"
            value={filters.startDate}
            onChange={(event) =>
              onFiltersChange({ ...filters, startDate: event.target.value })
            }
          />
        </label>

        <label className="field">
          <span className="field-label">End Date</span>
          <input
            className="field-input"
            type="date"
            value={filters.endDate}
            onChange={(event) =>
              onFiltersChange({ ...filters, endDate: event.target.value })
            }
          />
        </label>

        <label className="field">
          <span className="field-label">Category</span>
          <select
            className="field-input"
            value={filters.category}
            onChange={(event) =>
              onFiltersChange({
                ...filters,
                category: event.target.value as ExpenseFilters["category"],
              })
            }
          >
            <option value="All">All</option>
            {EXPENSE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field-label">Search</span>
          <input
            className="field-input"
            type="search"
            placeholder="Description..."
            value={filters.query}
            onChange={(event) => onFiltersChange({ ...filters, query: event.target.value })}
          />
        </label>

        <label className="field">
          <span className="field-label">Currency</span>
          <select
            className="field-input"
            value={currency}
            onChange={(event) => onCurrencyChange(event.target.value as CurrencyCode)}
          >
            {CURRENCY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4">
        <button className="secondary-button" type="button" onClick={onResetFilters}>
          Clear Filters
        </button>
      </div>
    </section>
  );
}

