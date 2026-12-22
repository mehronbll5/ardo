import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { PageBanner } from "@/components/site/PageBanner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { depositProducts, loanProducts } from "@/data/site";
import { depositIncome, loanPayment } from "@/lib/calculator";

export const Route = createFileRoute("/calculator")({
  head: () => ({
    meta: [
      { title: "Ҳисобкунак — Ардо-Капитал" },
      { name: "description", content: "Пардохти моҳонаи қарз ва даромади пасандозро ҳисоб кунед." },
    ],
  }),
  component: CalculatorPage,
});

const num = (s: string) => Number(s.replace(/\s/g, "").replace(",", "."));
const money = (n: number) => n.toFixed(2);
const selectClass = "h-10 w-full rounded-md border border-input bg-background px-3 text-sm";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5 text-sm font-semibold">
      <span>{label}</span>
      {children}
    </label>
  );
}

function Result({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="space-y-2 rounded-2xl bg-brand-soft p-4" aria-live="polite">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 text-sm">
          <dt>{k}</dt>
          <dd className="font-bold text-primary">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function LoanCalculator() {
  const [index, setIndex] = useState(0);
  const [amount, setAmount] = useState("10000");
  const [months, setMonths] = useState("12");
  const [rate, setRate] = useState(String(loanProducts[0]?.rate ?? ""));
  const product = loanProducts[index]!;
  const term = Math.min(Math.max(Math.round(num(months)) || 0, 0), product.maxMonths);
  const valid = rate.trim() !== "" && num(amount) > 0 && term > 0 && num(rate) >= 0;
  const r = valid ? loanPayment(num(amount), num(rate), term) : null;

  return (
    <div className="space-y-4 rounded-3xl border border-border p-6 shadow-soft">
      <h2 className="text-2xl font-bold">Қарз</h2>
      <Field label="Намуди қарз">
        <select
          className={selectClass}
          value={index}
          onChange={(e) => {
            const i = Number(e.target.value);
            setIndex(i);
            setRate(String(loanProducts[i]?.rate ?? ""));
          }}
        >
          {loanProducts.map((p, i) => <option key={p.title} value={i}>{p.title}</option>)}
        </select>
      </Field>
      <Field label="Маблағ (сомонӣ)">
        <Input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </Field>
      <Field label={`Муҳлат (моҳ, то ${product.maxMonths})`}>
        <Input inputMode="numeric" value={months} onChange={(e) => setMonths(e.target.value)} />
      </Field>
      <Field label="Фоизи солона, %">
        <Input inputMode="decimal" value={rate} placeholder="Фоизро ворид кунед" onChange={(e) => setRate(e.target.value)} />
      </Field>
      <Result
        rows={[
          ["Муҳлати ҳисобшуда", `${term} моҳ`],
          ["Пардохти моҳона", r ? money(r.monthly) : "—"],
          ["Маблағи фоизҳо", r ? money(r.interest) : "—"],
          ["Ҳамагӣ", r ? money(r.total) : "—"],
        ]}
      />
      {valid ? (
        <Button asChild variant="gradient" className="w-full">
          <Link to="/apply" search={{ product: product.title, amount: num(amount), months: term }}>Дархост фиристодан</Link>
        </Button>
      ) : null}
    </div>
  );
}

function DepositCalculator() {
  const [index, setIndex] = useState(1);
  const [amount, setAmount] = useState("10000");
  const [months, setMonths] = useState("12");
  const product = depositProducts[index]!;
  const term = Math.min(Math.max(Math.round(num(months)) || 0, product.minMonths), product.maxMonths);
  const r = depositIncome(num(amount), product.rate, term);

  return (
    <div className="space-y-4 rounded-3xl border border-border p-6 shadow-soft">
      <h2 className="text-2xl font-bold">Пасандоз</h2>
      <Field label="Намуди пасандоз (шахсони воқеӣ)">
        <select className={selectClass} value={index} onChange={(e) => setIndex(Number(e.target.value))}>
          {depositProducts.map((p, i) => <option key={p.title} value={i}>{p.title} — {p.rate}%</option>)}
        </select>
      </Field>
      <Field label={`Маблағ (${product.currency})`}>
        <Input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </Field>
      <Field label={`Муҳлат (моҳ, ${product.minMonths}–${product.maxMonths})`}>
        <Input inputMode="numeric" value={months} onChange={(e) => setMonths(e.target.value)} />
      </Field>
      <Result
        rows={[
          ["Муҳлати ҳисобшуда", `${term} моҳ`],
          ["Даромади моҳона", money(r.monthly)],
          ["Даромад дар тамоми муҳлат", money(r.interest)],
        ]}
      />
      {r.interest > 0 ? (
        <Button asChild variant="gradient" className="w-full">
          <Link to="/apply" search={{ product: `Пасандоз: ${product.title}`, amount: num(amount), months: term }}>Дархост фиристодан</Link>
        </Button>
      ) : null}
    </div>
  );
}

function CalculatorPage() {
  return (
    <>
      <PageBanner title="Ҳисобкунак" />
      <section className="container-site mt-12 grid items-start gap-6 md:grid-cols-2">
        <LoanCalculator />
        <DepositCalculator />
      </section>
      <p className="container-site mt-6 text-xs text-muted-foreground">
        Ҳисоб тахминӣ аст ва давраи имтиёзнокро ба назар намегирад. Шартҳои аниқро мутахассис муайян мекунад.
      </p>
    </>
  );
}
