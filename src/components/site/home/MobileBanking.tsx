import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Bell, CheckCircle2, Clock3, CreditCard } from "lucide-react";

import appApple from "@/assets/ardo/app-apple.png";
import appGoogle from "@/assets/ardo/app-google.png";
import phones from "@/assets/ardo/slide-bg.png";
import { Button } from "@/components/ui/button";
import { mobileBenefits, mobileCategories, social } from "@/data/site";
import { Rings, SectionHeading } from "../PageBanner";
import { Reveal } from "../Reveal";

const benefitIcons = [CreditCard, Clock3, Bell];

export function MobileBanking() {
  return (
    <section className="container-site py-20 md:py-28">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-hero px-6 py-12 text-on-dark shadow-elevated sm:px-10 md:rounded-[2.5rem] lg:px-16 lg:py-20">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div className="absolute -right-20 top-1/4 h-80 w-80 rounded-full bg-brand opacity-50 blur-3xl" aria-hidden />

        <div className="relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] [&>*]:min-w-0">
          <div>
            <SectionHeading
              light
              eyebrow="Бонки мобилӣ"
              title="Бонк дар кафи дасти шумо"
              text="Бонкдории мобилӣ – содда ва дастрас. Ҳамаи пардохтҳо ва интиқолҳо дар як барнома."
              className="mb-8 md:mb-10"
            />
            <div className="space-y-3">
              {mobileBenefits.map((b, i) => {
                const Icon = benefitIcons[i] ?? CheckCircle2;
                return (
                  <Reveal key={b.title} delay={i * 90}>
                    <div className="glass-dark flex gap-4 rounded-2xl p-4 transition-colors duration-300 hover:bg-glass-border">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-background text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-bold">{b.title}</h3>
                        <p className="mt-0.5 text-sm leading-relaxed text-on-dark-muted">{b.text}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
            <Reveal delay={200} className="mt-8 flex flex-wrap items-center gap-3">
              <a href={social.appStore} target="_blank" rel="noreferrer" className="transition-transform hover:-translate-y-0.5"><img src={appApple} alt="App Store" className="h-12 w-auto" /></a>
              <a href={social.googlePlay} target="_blank" rel="noreferrer" className="transition-transform hover:-translate-y-0.5"><img src={appGoogle} alt="Google Play" className="h-12 w-auto" /></a>
              <Button asChild variant="glass" size="lg">
                <Link to="/mobile-bank">
                  Муфассал <ArrowUpRight className="transition-transform duration-300 group-hover/btn:rotate-45" />
                </Link>
              </Button>
            </Reveal>
          </div>

          <Reveal delay={150} className="relative mx-auto w-full max-w-[460px]">
            <Rings className="left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 text-on-dark" />
            <img src={phones} alt="Барномаи мобилии Ардо-Капитал" loading="lazy" className="relative w-full animate-float-slow drop-shadow-2xl" />
            <div className="absolute -left-4 bottom-16 hidden animate-float items-center gap-2.5 rounded-2xl bg-background px-4 py-3 text-primary shadow-elevated sm:flex">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-primary text-primary-foreground">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <span className="text-sm font-bold text-foreground">Пардохт анҷом ёфт</span>
            </div>
          </Reveal>
        </div>

        <div className="relative mt-12 flex flex-wrap gap-2 border-t border-glass-border pt-8">
          {mobileCategories.map((c) => (
            <span key={c} className="glass-dark rounded-full px-3.5 py-1.5 text-xs font-semibold text-on-dark-muted">
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
