import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** Concentric rings used as a quiet geometric accent on gradient surfaces. */
export function Rings({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden className={cn("pointer-events-none absolute", className)}>
      {[190, 150, 110, 70].map((r) => (
        <circle key={r} cx="200" cy="200" r={r} stroke="currentColor" strokeOpacity={0.14 + (190 - r) / 1200} />
      ))}
    </svg>
  );
}

export function PageBanner({ title, eyebrow }: { title: string; eyebrow?: string }) {
  return (
    <section className="relative -mt-[76px] overflow-hidden rounded-b-[2rem] bg-gradient-hero pt-[76px] text-on-dark md:-mt-[84px] md:rounded-b-[3rem] md:pt-[84px]">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <Rings className="-right-24 -top-16 h-[420px] w-[420px] text-on-dark md:right-0" />
      <div className="container-site relative py-14 md:py-20">
        <Reveal>
          <nav aria-label="breadcrumb" className="flex items-center gap-1.5 text-sm font-medium text-on-dark-muted">
            <Link to="/" className="transition-colors hover:text-on-dark">Асосӣ</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="truncate text-on-dark">{eyebrow ?? title}</span>
          </nav>
          <h1 className="font-display mt-5 max-w-3xl text-3xl font-semibold leading-tight text-balance sm:text-5xl">{title}</h1>
        </Reveal>
      </div>
    </section>
  );
}

type HeadingProps = {
  eyebrow?: string | undefined;
  title: ReactNode;
  text?: ReactNode | undefined;
  align?: "left" | "center";
  light?: boolean;
  action?: ReactNode;
  className?: string;
};

/** Shared section heading: eyebrow pill, display title, supporting text and an optional action. */
export function SectionHeading({ eyebrow, title, text, align = "left", light = false, action, className }: HeadingProps) {
  const center = align === "center";
  return (
    <Reveal
      className={cn(
        "mb-10 md:mb-14",
        center ? "mx-auto max-w-3xl text-center" : action ? "flex flex-col gap-6 md:flex-row md:items-end md:justify-between" : "max-w-3xl",
        className,
      )}
    >
      <div className={cn(!center && action && "max-w-2xl")}>
        {eyebrow && (
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]",
              light ? "glass-dark text-on-dark" : "bg-brand-soft text-primary",
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", light ? "bg-on-dark" : "bg-brand")} />
            {eyebrow}
          </span>
        )}
        <h2
          className={cn(
            "font-display mt-5 text-[1.7rem] font-semibold leading-[1.15] text-balance sm:text-4xl lg:text-[2.6rem]",
            light ? "text-on-dark" : "text-foreground",
          )}
        >
          {title}
        </h2>
        {text && (
          <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", center && "mx-auto max-w-2xl", light ? "text-on-dark-muted" : "text-body")}>
            {text}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}

/** Centered heading used by the inner pages. */
export function SectionTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return <SectionHeading align="center" title={children} text={sub} />;
}
