import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { PageBanner } from "@/components/site/PageBanner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contacts, depositProducts, loanProducts } from "@/data/site";
import { submitApplication } from "@/lib/submit-application";

type Search = { product?: string; amount?: number; months?: number };

export const Route = createFileRoute("/apply")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    ...(typeof s["product"] === "string" && { product: s["product"] }),
    ...(Number(s["amount"]) > 0 && { amount: Number(s["amount"]) }),
    ...(Number(s["months"]) > 0 && { months: Number(s["months"]) }),
  }),
  head: () => ({
    meta: [
      { title: "Дархости онлайн — Ардо-Капитал" },
      { name: "description", content: "Дархости онлайнии қарз ё пасандоз." },
    ],
  }),
  component: ApplyPage,
});

const products = [...loanProducts.map((p) => p.title), ...depositProducts.map((p) => `Пасандоз: ${p.title}`)];

function ApplyPage() {
  const search = Route.useSearch();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({
    product: products.includes(search.product ?? "") ? search.product! : products[0]!,
    name: "",
    phone: "",
    amount: String(search.amount ?? ""),
    months: String(search.months ?? "12"),
    comment: "",
    consent: false,
    website: "",
  });
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await submitApplication({ data: { ...form, amount: Number(form.amount), months: Number(form.months) } });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <PageBanner title="Дархости онлайн" />
      <section className="container-site mt-12 max-w-xl">
        {status === "sent" ? (
          <p role="status" className="rounded-3xl bg-brand-soft p-8 text-center font-bold text-primary">
            Дархости шумо қабул шуд. Мутахассис бо шумо тамос мегирад.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <label className="block text-sm font-semibold">
              Маҳсулот
              <select className="mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={form.product} onChange={set("product")}>
                {products.map((p) => <option key={p}>{p}</option>)}
              </select>
            </label>
            <label className="block text-sm font-semibold">
              Ном
              <Input required minLength={2} maxLength={80} autoComplete="name" value={form.name} onChange={set("name")} className="mt-1.5" />
            </label>
            <label className="block text-sm font-semibold">
              Телефон
              <Input required type="tel" autoComplete="tel" placeholder="+992 ..." pattern="[+0-9 \(\)\-]{9,30}" value={form.phone} onChange={set("phone")} className="mt-1.5" />
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className="block text-sm font-semibold">
                Маблағ
                <Input required type="number" min={1} max={10000000} step="any" value={form.amount} onChange={set("amount")} className="mt-1.5" />
              </label>
              <label className="block text-sm font-semibold">
                Муҳлат (моҳ)
                <Input required type="number" min={1} max={120} value={form.months} onChange={set("months")} className="mt-1.5" />
              </label>
            </div>
            <label className="block text-sm font-semibold">
              Эзоҳ
              <Textarea maxLength={1000} value={form.comment} onChange={set("comment")} className="mt-1.5" />
            </label>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={form.website} onChange={set("website")} />
            <label className="flex gap-3 text-sm">
              <input type="checkbox" required checked={form.consent} onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))} />
              Ман ба коркарди маълумоти шахсии худ барои баррасии дархост розӣ ҳастам.
            </label>
            {status === "error" && (
              <p role="alert" className="text-sm font-semibold text-destructive">
                Дархост фиристода нашуд. Лутфан занг занед: <a className="underline" href={contacts.phone1Href}>{contacts.phone1}</a>
              </p>
            )}
            <Button type="submit" variant="gradient" size="lg" className="w-full" disabled={status === "sending"}>
              {status === "sending" ? "Фиристода мешавад…" : "Фиристодан"}
            </Button>
          </form>
        )}
      </section>
    </>
  );
}
