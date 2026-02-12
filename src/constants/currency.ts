import { CurrencyCode } from "@/types/expense";

export const CURRENCY_OPTIONS: { label: string; value: CurrencyCode }[] = [
  { label: "USD ($)", value: "USD" },
  { label: "EUR (€)", value: "EUR" },
  { label: "GBP (£)", value: "GBP" },
  { label: "BRL (R$)", value: "BRL" },
];

