import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Send, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { hero, licenseNo } from "@/data/site";
import { Rings } from "../PageBanner";
import { RatesBox } from "../RatesBox";
import { Reveal } from "../Reveal";

export function Hero() {
  return (
    <section className="relative -mt-[76px] overflow-hidden rounded-b-[2rem] bg-gradient-hero pt-[76px] text-on-dark md:-mt-[84px] md:rounded-b-[3rem] md:pt-[84px]">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <Rings className="-right-40 top-10 h-[640px] w-[640px] text-on-dark" />
      <div className="absolute -left-24 top-1/3 h-72 w-72 animate-float-slow rounded-full bg-brand opacity-40 blur-3xl" aria-hidden />

      <div className="container-site relative grid grid-cols-1 items-center gap-14 pb-16 pt-12 md:pb-24 md:pt-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16 lg:pb-28 lg:pt-20 [&>*]:min-w-0">
        <Reveal>
          <span className="glass-dark inline-flex max-w-full items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-xs font-semibold sm:text-[13px]">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-background text-primary">
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
            <span className="truncate">{hero.eyebrow}</span>
          </span>

          <h1 className="font-display mt-7 text-[2.15rem] font-semibold leading-[1.08] text-balance sm:text-5xl lg:text-[3.5rem]">
            {hero.titleStart} <span className="text-gradient-light">{hero.titleAccent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-on-dark-muted sm:text-lg">{hero.text}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="hero" size="xl">
              <Link to="/apply">
                Қарз гирифтан
                <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link to="/deposits">Пасандоз кушодан</Link>
            </Button>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-glass-border pt-8 sm:gap-8">
            {hero.stats.map((s) => (
              <div key={s.label} className="min-w-0">
                <dt className="font-display text-2xl font-semibold sm:text-[2rem]">{s.value}</dt>
                <dd className="mt-1.5 text-xs leading-snug text-on-dark-muted sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={150} className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
          <div className="glass-dark absolute -left-6 -top-8 z-10 hidden animate-float items-center gap-3 rounded-2xl px-4 py-3 shadow-elevated sm:flex">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-background text-primary">
              <BadgeCheck className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-on-dark-muted">Иҷозатнома</span>
              <span className="block text-sm font-bold">{licenseNo}</span>
            </span>
          </div>

          <RatesBox />

          <div className="glass-dark absolute -bottom-16 -right-4 z-10 hidden items-center gap-3 rounded-2xl px-4 py-3 shadow-elevated [animation-delay:1.5s] sm:flex sm:animate-float">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary">
              <Send className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-sm font-bold">Интиқол бе камиссия</span>
              <span className="block text-[11px] text-on-dark-muted">ба ҳамёнҳои дигар</span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
