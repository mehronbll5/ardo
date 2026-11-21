export type Currency = "USD" | "EUR" | "RUB" | "TJS";

export const rateDate = "11-11-2026";

/** Ardo-Capital cash rates (buy / sell), TJS per 1 unit. */
export const ardoRates: { code: Exclude<Currency, "TJS">; buy: number; sell: number }[] = [
  { code: "USD", buy: 9.37, sell: 9.47 },
  { code: "EUR", buy: 10.91, sell: 11.11 },
  { code: "RUB", buy: 0.121, sell: 0.123 },
];

/** National Bank of Tajikistan official rates, TJS per 1 unit. */
export const nbtRates: Record<Currency, number> = {
  USD: 9.2086,
  EUR: 10.3311,
  RUB: 0.111,
  TJS: 1,
};

export const currencyLabels: Record<Currency, string> = {
  USD: "Доллар ИМА",
  EUR: "ЕВРО",
  RUB: "Рубл",
  TJS: "Сомонӣ",
};

/** Converts an amount between currencies through TJS using the NBT official rates. */
export function convert(amount: number, from: Currency, to: Currency, rates = nbtRates): number {
  if (!Number.isFinite(amount)) return 0;
  return (amount * rates[from]) / rates[to];
}
