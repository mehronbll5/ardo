import { HandHeart, Landmark, ShieldCheck, Zap, type LucideIcon } from "lucide-react";

import aboutMain from "@/assets/ardo/about-main.jpg";
import { advantages, companyIntro, partners } from "@/data/site";
import { SectionHeading } from "../PageBanner";
import { Reveal } from "../Reveal";

const icons: Record<string, LucideIcon> = { license: ShieldCheck, insurance: Landmark, speed: Zap, together: HandHeart };

export function Advantages() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-brand-soft py-20 md:rounded-[3rem] md:py-28">
      <div className="bg-grid-brand absolute inset-0" aria-hidden />
      <div className="container-site relative">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 [&>*]:min-w-0">
          <div>
            <SectionHeading eyebrow="Чаро Ардо-Капитал" title="Эътимоде, ки бо кор сохта мешавад" text={companyIntro} className="mb-8 md:mb-10" />
            <Reveal delay={100} className="relative">
              <img src={aboutMain} alt="Офиси Ардо-Капитал" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card" />
              <div className="glass-light absolute bottom-4 left-4 right-4 flex items-center gap-4 rounded-2xl p-4 shadow-soft sm:right-auto">
                <span className="font-display text-gradient-brand text-3xl font-semibold">2018</span>
                <span className="text-sm font-semibold leading-snug text-foreground">
                  соли гирифтани иҷозатномаи
                  <br />
                  Бонки миллии Тоҷикистон
                </span>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:pt-24">
            {advantages.map((a, i) => {
              const Icon = icons[a.key] ?? ShieldCheck;
              return (
                <Reveal key={a.key} delay={i * 90} className={i % 2 === 1 ? "sm:translate-y-8" : ""}>
                  <article className="group h-full rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-500 ease-soft hover:-translate-y-1 hover:shadow-elevated">
                    <div className="flex items-start justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow transition-transform duration-500 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-sm font-semibold text-muted-foreground">0{i + 1}</span>
                    </div>
                    <h3 className="mt-6 text-lg font-bold leading-snug text-foreground">{a.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">{a.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal className="mt-20 md:mt-24">
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Шарикони мо</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {partners.map((p) => (
              <a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                aria-label={p.name}
                className="grid h-24 place-items-center rounded-2xl border border-border bg-card px-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card"
              >
                <img src={p.image} alt={p.name} loading="lazy" className="max-h-14 w-auto object-contain" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
