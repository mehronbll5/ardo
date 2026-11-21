import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays, Megaphone } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { announcement, posts } from "@/data/site";
import { SectionHeading } from "../PageBanner";
import { Reveal } from "../Reveal";

export function News() {
  // Lead with a photo story; the first post's artwork has app badges baked in that clash with overlaid text.
  const [p0, p1, ...more] = posts.slice(0, 4);
  const featured = p1;
  const list = [p0, ...more].filter((p) => p !== undefined);
  const [expanded, setExpanded] = useState(false);
  if (!featured) return null;

  return (
    <section className="container-site pb-20 md:pb-28">
      <SectionHeading
        eyebrow="Ахборот"
        title="Навигариҳо ва эълонҳо"
        action={
          <Button asChild variant="outline" size="lg">
            <Link to="/news">
              Ҳамаи ахборот <ArrowUpRight />
            </Link>
          </Button>
        }
      />

      <div className="grid gap-5 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <Link
            to="/news/$slug"
            params={{ slug: featured.slug }}
            className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl bg-brand-deep shadow-card md:min-h-[460px]"
          >
            <img src={featured.image} alt={featured.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-105" />
            <div className="bg-gradient-photo absolute inset-0" />
            <div className="relative p-6 sm:p-8">
              <span className="glass-dark inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-on-dark">
                <CalendarDays className="h-3.5 w-3.5" />
                {featured.date}
              </span>
              <h3 className="font-display text-photo mt-4 text-2xl font-semibold leading-tight sm:text-3xl">{featured.title}</h3>
              <p className="mt-3 line-clamp-2 max-w-xl text-sm text-on-dark-muted sm:text-base">{featured.excerpt}</p>
            </div>
          </Link>
        </Reveal>

        <div className="flex flex-col gap-4 lg:col-span-5">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90}>
              <Link
                to="/news/$slug"
                params={{ slug: p.slug }}
                className="group flex items-center gap-4 rounded-3xl border border-border bg-card p-3 pr-5 shadow-soft transition-all duration-500 ease-soft hover:-translate-y-0.5 hover:shadow-card"
              >
                <img src={p.image} alt={p.title} loading="lazy" className="h-24 w-24 shrink-0 rounded-2xl object-cover sm:w-32" />
                <div className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5 text-brand" />
                    {p.date}
                  </span>
                  <h3 className="mt-1.5 line-clamp-2 font-bold leading-snug text-foreground transition-colors group-hover:text-primary">{p.title}</h3>
                </div>
                <ArrowUpRight className="hidden h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:rotate-45 group-hover:text-primary sm:block" />
              </Link>
            </Reveal>
          ))}

          <Reveal delay={300} className="flex-1">
            <div className="h-full rounded-3xl bg-brand-soft p-6">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                <Megaphone className="h-4 w-4" /> Эълон
              </span>
              <p className={`mt-3 text-sm leading-relaxed text-body ${expanded ? "" : "line-clamp-3"}`}>{announcement}</p>
              <button type="button" onClick={() => setExpanded((v) => !v)} className="mt-3 text-sm font-bold text-primary hover:underline">
                {expanded ? "Камтар" : "Бештар хонед"}
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
