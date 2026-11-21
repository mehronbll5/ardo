import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contacts } from "@/data/site";
import { Rings } from "../PageBanner";
import { Reveal } from "../Reveal";

const rows = [
  { Icon: Phone, label: "Телефон", value: contacts.phone1, href: contacts.phone1Href },
  { Icon: Phone, label: "Телефон", value: contacts.phone2, href: contacts.phone2Href },
  { Icon: Mail, label: "Email", value: contacts.email, href: `mailto:${contacts.email}` },
  { Icon: MapPin, label: "Суроға", value: contacts.address, href: contacts.mapUrl },
];

export function CtaBlock() {
  return (
    <section className="container-site">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-primary p-7 text-on-dark shadow-elevated sm:p-12 md:rounded-[2.5rem] lg:p-16">
          <div className="bg-grid absolute inset-0" aria-hidden />
          <Rings className="-right-32 -top-32 h-[520px] w-[520px] text-on-dark" />
          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] [&>*]:min-w-0">
            <div>
              <span className="glass-dark inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold">
                <Clock className="h-3.5 w-3.5" /> {contacts.hours}
              </span>
              <h2 className="font-display mt-6 text-[1.7rem] font-semibold leading-[1.15] text-balance sm:text-4xl lg:text-[2.6rem]">
                Савол доред? Мо омодаем ба шумо кумак кунем.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-on-dark-muted sm:text-lg">
                Мутахассисони мо дар интихоби қарз, пасандоз ё интиқоли маблағ ба шумо маслиҳат медиҳанд.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="hero" size="xl">
                  <Link to="/contact">
                    Ба мо нависед <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild variant="glass" size="xl">
                  <a href={contacts.phone1Href}>
                    <Phone /> Занг задан
                  </a>
                </Button>
              </div>
            </div>

            <div className="glass-dark rounded-3xl p-2">
              {rows.map(({ Icon, label, value, href }) => (
                <a
                  key={value}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-glass-border"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-background text-primary transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-on-dark-muted">{label}</span>
                    <span className="block truncate font-bold">{value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
