export type Application = {
  product: string;
  name: string;
  phone: string;
  amount: number;
  months: number;
  comment: string;
  consent: boolean;
  /** Honeypot: hidden from people, filled in by bots. */
  website: string;
};

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Server-side check of untrusted form data. Throws on invalid input. */
export function parseApplication(input: unknown): Application {
  const d = (input ?? {}) as Record<string, unknown>;
  const a: Application = {
    product: text(d["product"], 80),
    name: text(d["name"], 80),
    phone: text(d["phone"], 30),
    amount: Number(d["amount"]),
    months: Number(d["months"]),
    comment: text(d["comment"], 1000),
    consent: d["consent"] === true,
    website: text(d["website"], 100),
  };
  const digits = a.phone.replace(/\D/g, "").length;
  if (!a.product || a.name.length < 2) throw new Error("invalid name or product");
  if (digits < 9 || digits > 15) throw new Error("invalid phone");
  if (!(a.amount > 0 && a.amount <= 10_000_000)) throw new Error("invalid amount");
  if (!(Number.isInteger(a.months) && a.months >= 1 && a.months <= 120)) throw new Error("invalid term");
  if (!a.consent) throw new Error("consent required");
  return a;
}

export function formatApplication(a: Application): string {
  return [
    "Дархости нав аз сомона",
    `Маҳсулот: ${a.product}`,
    `Ном: ${a.name}`,
    `Телефон: ${a.phone}`,
    `Маблағ: ${a.amount}`,
    `Муҳлат: ${a.months} моҳ`,
    a.comment ? `Эзоҳ: ${a.comment}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}
