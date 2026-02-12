import { todayInputDateValue, toInputDateValue } from "@/lib/date";
import { Expense } from "@/types/expense";

interface SeedRow {
  daysAgo: number;
  amount: number;
  category: Expense["category"];
  description: string;
}

const seedRows: SeedRow[] = [
  { daysAgo: 1, amount: 18.45, category: "Food", description: "Lunch bowl" },
  {
    daysAgo: 2,
    amount: 42.2,
    category: "Transportation",
    description: "Rideshare to client meeting",
  },
  {
    daysAgo: 4,
    amount: 89.99,
    category: "Shopping",
    description: "Office accessories",
  },
  {
    daysAgo: 7,
    amount: 64.5,
    category: "Entertainment",
    description: "Streaming and movie tickets",
  },
  {
    daysAgo: 12,
    amount: 120,
    category: "Bills",
    description: "Internet and utilities",
  },
  {
    daysAgo: 18,
    amount: 27.3,
    category: "Food",
    description: "Coffee and snacks",
  },
];

export function createSeedExpenses(now: Date = new Date()): Expense[] {
  const currentDate = todayInputDateValue();

  return seedRows.map((row, index) => {
    const date = new Date(now);
    date.setDate(date.getDate() - row.daysAgo);
    const eventDate = toInputDateValue(date);
    const createdAt = new Date(
      `${eventDate}T${String(8 + index).padStart(2, "0")}:00:00`,
    ).toISOString();

    return {
      id: `seed-${index + 1}`,
      date: eventDate <= currentDate ? eventDate : currentDate,
      amount: row.amount,
      category: row.category,
      description: row.description,
      createdAt,
      updatedAt: createdAt,
    };
  });
}

