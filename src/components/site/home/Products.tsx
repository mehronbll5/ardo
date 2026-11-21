import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Building2,
  FileStack,
  Globe2,
  HandCoins,
  PiggyBank,
  ShoppingBag,
  Smartphone,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { credits, services } from "@/data/site";
import { Rings, SectionHeading } from "../PageBanner";
import { Reveal } from "../Reveal";

const icons: Record<string, LucideIcon> = {
  credit: HandCoins,
  deposit: FileStack,
  mobile: Smartphone,
  cash: Wallet,
  transfer: Globe2,
  goods: ShoppingBag,
  mhb: Building2,
};

const links: Record<string, string> = { cash: "/contact", goods: "/credit" };

function ProductCard({ k, title, text, to, delay }: { k: string; title: string; text: string; to: string; delay: number }) {
  const Icon = icons[k] ?? Wallet;
  return (
    <Reveal delay={delay} className="h-full">
      <Link
        to={to}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-500 ease-soft hover:-translate-y-1 hover:border-brand-tint hover:shadow-elevated"
      >
        <span className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-brand-tint opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
        <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-primary transition-all duration-500 group-hover:bg-gradient-primary group-hover:text-primary-foreground group-hover:shadow-glow">
          <Icon className="h-5 w-5" />
        </span>
        <h3 className="relative mt-6 text-lg font-bold leading-snug text-foreground [overflow-wrap:anywhere]">{title}</h3>
        <p className="relative mt-2 line-clamp-3 text-sm leading-relaxed text-body">{text}</p>
        <span className="relative mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-primary">
          Муфассал
          <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-soft transition-all duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </span>
      </Link>
    </Reveal>
  );
}

export function Products() {
  const credit = services.find((s) => s.key === "credit")!;
  const rest = services.filter((s) => s.key !== "credit");

  return (
    <section className="container-site py-20 md:py-28">
      <SectionHeading
        eyebrow="Хизматрасонии мо"
        title="Маҳсулоти молиявӣ барои ҳар як ҳадаф"
        text="Аз қарзи истеъмолӣ то амонатҳои мӯҳлатнок — ҳалли мувофиқро барои худ, оила ва тиҷорат интихоб кунед."
        action={
          <Button asChild variant="outline" size="lg">
            <Link to="/credit">
              Ҳамаи қарзҳо <ArrowUpRight />
            </Link>
          </Button>
        }
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <Reveal className="md:col-span-2">
          <Link
            to="/credit"
            className="group relative grid h-full overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-500 ease-soft hover:-translate-y-1 hover:shadow-elevated sm:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="relative z-10 flex flex-col p-7 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
                <HandCoins className="h-5 w-5" />
              </span>
              <h3 className="font-display mt-6 text-2xl font-semibold text-foreground">{credit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{credit.text}. Тамоми қарзҳо дар асоси шартҳои «зудӣ, амният ва баргардонидан» дода мешаванд.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {credits.slice(0, 6).map((c) => (
                  <span key={c.title} className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-primary">
                    {c.title}
                  </span>
                ))}
              </div>
              <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold text-primary">
                Интихоби қарз
                <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </span>
            </div>
            <div className="relative min-h-56 overflow-hidden">
              <img src={credit.image} alt="Қарздиҳӣ" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-b from-card via-transparent to-transparent sm:bg-gradient-to-r" />
            </div>
          </Link>
        </Reveal>

        <Reveal delay={100}>
          <Link
            to="/deposits"
            className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-deep p-7 text-on-dark shadow-card transition-all duration-500 ease-soft hover:-translate-y-1 hover:shadow-elevated sm:p-8"
          >
            <Rings className="-bottom-28 -right-28 h-80 w-80 text-on-dark transition-transform duration-700 group-hover:scale-110" />
            <span className="glass-dark relative grid h-12 w-12 place-items-center rounded-2xl">
              <PiggyBank className="h-5 w-5" />
            </span>
            <p className="relative mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-on-dark-muted">Пасандозҳо</p>
            <p className="font-display relative mt-2 text-5xl font-semibold">
              <span className="align-top text-2xl">то </span>15%
            </p>
            <p className="relative mt-3 text-sm leading-relaxed text-on-dark-muted">солона бо сомонӣ барои шахсони воқеӣ, пардохти фоизҳо ҳар моҳ.</p>
            <span className="relative mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold">
              Кушодани пасандоз
              <span className="grid h-7 w-7 place-items-center rounded-full bg-background text-primary transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </span>
          </Link>
        </Reveal>

        {rest.map((s, i) => (
          <ProductCard key={s.key} k={s.key} title={s.title} text={s.text} to={links[s.key] ?? ("to" in s ? s.to : "/contact")} delay={(i % 3) * 90} />
        ))}
      </div>
    </section>
  );
}
