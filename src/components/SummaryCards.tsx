import { formatCurrency } from "@/lib/format";
import { ExpenseSummary } from "@/lib/filters";
import { CurrencyCode } from "@/types/expense";

interface SummaryCardsProps {
  summary: ExpenseSummary;
  currency: CurrencyCode;
}

export function SummaryCards({ summary, currency }: SummaryCardsProps) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      <article className="metric-card">
        <p className="metric-label">Total Spent</p>
        <p className="metric-value metric-value-numeric">
          {formatCurrency(summary.total, currency)}
        </p>
      </article>

      <article className="metric-card">
        <p className="metric-label">This Month</p>
        <p className="metric-value metric-value-numeric">
          {formatCurrency(summary.monthTotal, currency)}
        </p>
      </article>

      <article className="metric-card">
        <p className="metric-label">Top Category</p>
        <p className="metric-value metric-value-text">{summary.topCategory}</p>
      </article>
    </section>
  );
}
