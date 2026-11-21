import { ArrowDownUp, ChevronDown } from "lucide-react";
import { useState } from "react";

import { ardoRates, convert, currencyLabels, nbtRates, rateDate, type Currency } from "@/lib/currency";
import { cn } from "@/lib/utils";

const codes: Currency[] = ["USD", "EUR", "RUB", "TJS"];
const symbols: Record<Currency, string> = { USD: "$", EUR: "€", RUB: "₽", TJS: "SM" };

function CurrencySelect({ value, onChange, label }: { value: Currency; onChange: (c: Currency) => void; label: string }) {
  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as Currency)}
        className="cursor-pointer appearance-none rounded-full bg-glass-border py-1.5 pl-3 pr-8 text-sm font-bold text-on-dark outline-none transition-colors hover:bg-glass focus-visible:ring-2 focus-visible:ring-on-dark [&>option]:text-foreground"
      >
        {codes.map((c) => (
          <option key={c} value={c}>
            {c} · {currencyLabels[c]}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 h-4 w-4 text-on-dark-muted" />
    </label>
  );
}

/** Frosted currency widget for the hero: Ardo cash rates, NBT rates and a converter. */
export function RatesBox() {
  const [tab, setTab] = useState<"rates" | "converter">("rates");
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState<Currency>("USD");
  const [to, setTo] = useState<Currency>("TJS");
  const [spin, setSpin] = useState(0);
  const result = convert(parseFloat(amount.replace(",", ".")), from, to);

  return (
    <div className="glass-dark relative rounded-[1.75rem] p-5 text-on-dark shadow-elevated sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-on-dark-muted">Қурби асъор</p>
          <p className="mt-1 font-display text-lg font-semibold">Ардо-Капитал</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-glass-border px-3 py-1.5 text-xs font-semibold">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-on-dark" />
            <span className="relative h-2 w-2 rounded-full bg-on-dark" />
          </span>
          {rateDate}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 rounded-full bg-glass p-1 text-sm font-semibold" role="tablist">
        {(
          [
            ["rates", "Қурби асъор"],
            ["converter", "Конвертор"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={cn(
              "rounded-full py-2 transition-all duration-300",
              tab === key ? "bg-background text-primary shadow-soft" : "text-on-dark-muted hover:text-on-dark",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "rates" ? (
        <div className="mt-5 animate-in fade-in duration-300">
          <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-2 px-1 pb-2 text-[11px] font-bold uppercase tracking-wider text-on-dark-muted">
            <span>Асъор</span>
            <span className="text-right">Харид</span>
            <span className="text-right">Фурӯш</span>
            <span className="text-right">НБТ</span>
          </div>
          <div className="divide-y divide-glass-border">
            {ardoRates.map((r) => (
              <div key={r.code} className="grid grid-cols-[1.4fr_1fr_1fr_1fr] items-center gap-2 px-1 py-3 tabular-nums">
                <span className="flex min-w-0 items-center gap-2.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-glass-border text-sm font-bold">{symbols[r.code]}</span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold">{r.code}</span>
                    <span className="block truncate text-[11px] text-on-dark-muted">{currencyLabels[r.code]}</span>
                  </span>
                </span>
                <span className="text-right text-sm font-semibold sm:text-[15px]">{r.buy}</span>
                <span className="text-right text-sm font-semibold sm:text-[15px]">{r.sell}</span>
                <span className="text-right text-sm font-medium text-on-dark-muted">{nbtRates[r.code]}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-on-dark-muted">Нархҳо бо сомонӣ барои 1 воҳиди асъор. НБТ — қурби расмии Бонки миллии Тоҷикистон.</p>
        </div>
      ) : (
        <div className="mt-5 animate-in fade-in duration-300">
          <p className="text-[11px] font-bold uppercase tracking-wider text-on-dark-muted">Мувофиқи қурби НБТ</p>
          <div className="relative mt-3 space-y-2">
            <div className="rounded-2xl bg-glass p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-on-dark-muted">Маблағ</span>
                <CurrencySelect value={from} onChange={setFrom} label="Аз асъор" />
              </div>
              <input
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                aria-label="Маблағ"
                className="mt-2 w-full bg-transparent font-display text-2xl font-semibold text-on-dark outline-none placeholder:text-on-dark-muted"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setFrom(to);
                setTo(from);
                setSpin((s) => s + 180);
              }}
              aria-label="Иваз кардан"
              className="absolute left-1/2 top-1/2 z-10 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-background text-primary shadow-elevated transition-transform hover:scale-110"
            >
              <ArrowDownUp className="h-4 w-4 transition-transform duration-500" style={{ transform: `rotate(${spin}deg)` }} />
            </button>
            <div className="rounded-2xl bg-glass p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-on-dark-muted">Натиҷа</span>
                <CurrencySelect value={to} onChange={setTo} label="Ба асъор" />
              </div>
              <output className="mt-2 block truncate font-display text-2xl font-semibold">{result.toFixed(2)}</output>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
