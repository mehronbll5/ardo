import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { heroSlides, heroSliderLabels as L, type HeroSlide } from "@/data/site";
import { cn } from "@/lib/utils";

const STAGGER = 120;
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function SlideText({ slide }: { slide: HeroSlide }) {
  return (
    <div className="relative z-10 min-w-0">
      <h2
        className="slider-rise font-display text-[2rem] font-semibold leading-[1.05] text-foreground sm:text-5xl lg:text-[4.25rem]"
        style={d(100)}
      >
        {slide.title}
      </h2>
      <p
        className="slider-rise mt-3 max-w-md text-base leading-relaxed text-body sm:mt-5 sm:text-xl"
        style={d(100 + STAGGER)}
      >
        {slide.subtitle}
      </p>
      {slide.kind === "phones" ? (
        <div className="slider-rise mt-6 flex gap-3 sm:mt-9" style={d(100 + STAGGER * 3)}>
          {slide.stores.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="transition-transform duration-300 ease-soft hover:-translate-y-0.5"
            >
              <img src={s.image} alt={s.label} className="h-11 w-auto sm:h-12" />
            </a>
          ))}
        </div>
      ) : (
        <Link
          to={slide.to}
          className="slider-rise mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-background px-8 text-sm font-bold text-foreground shadow-soft transition-transform duration-300 ease-soft hover:-translate-y-0.5 sm:mt-9 sm:h-14 sm:w-auto sm:text-base"
          style={d(100 + STAGGER * 2)}
        >
          {slide.cta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

function SlideArt({ slide }: { slide: HeroSlide }) {
  if (slide.kind === "circles") {
    return (
      <div className="relative h-full w-full scale-[0.88] md:scale-100">
        {slide.circles.map((c, i) => (
          <div
            key={c.image}
            className="slider-pop absolute"
            style={{
              ...d(200 + STAGGER * i),
              left: `${c.x}%`,
              top: `${c.y}%`,
              height: `${c.size}%`,
              aspectRatio: "1",
              translate: "-50% -50%",
            }}
          >
            <img
              src={c.image}
              alt=""
              className="slider-float-slow h-full w-full rounded-full border-4 border-background object-cover shadow-elevated"
              style={d(i * 700)}
            />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="slider-zoom flex h-full w-full items-center justify-center" style={d(150)}>
      <img
        src={slide.image}
        alt=""
        className={cn(
          "slider-sway h-full w-full",
          slide.kind === "phones"
            ? "max-h-[440px] object-contain"
            : "object-cover object-[56%_50%]",
        )}
      />
    </div>
  );
}

function Slide({ slide }: { slide: HeroSlide }) {
  return (
    <div className="container-site grid h-full grid-rows-[auto_1fr] gap-4 pb-16 pt-8 md:grid-cols-[1fr_1.05fr] md:grid-rows-1 md:items-center md:gap-10 md:px-14 md:pb-24 md:pt-10">
      <SlideText slide={slide} />
      <div className="min-h-0 min-w-0 md:h-full md:py-6">
        <SlideArt slide={slide} />
      </div>
    </div>
  );
}

export function HeroSlider() {
  const total = heroSlides.length;
  const [state, setState] = useState({ current: 0, n: 0 });
  const [hover, setHover] = useState(false);
  const [touch, setTouch] = useState(false);
  const [hidden, setHidden] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const go = (to: number) =>
    setState((s) => {
      const next = ((to % total) + total) % total;
      return next === s.current ? s : { current: next, n: s.n + 1 };
    });

  const paused = hover || touch || hidden;
  const slide = heroSlides[state.current] ?? heroSlides[0]!;
  const next = () => go(state.current + 1);

  return (
    <section className="px-3 pt-4 md:px-4 md:pt-6">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={L.region}
        data-paused={paused}
        className="relative mx-auto h-[min(80svh,640px)] min-h-[540px] w-full max-w-[1600px] overflow-hidden rounded-[2rem] bg-gradient-slider md:h-[560px] md:min-h-0 md:rounded-[2.5rem]"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onTouchStart={(e) => {
          setTouch(true);
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          setTouch(false);
          const start = touchX.current;
          touchX.current = null;
          const end = e.changedTouches[0]?.clientX;
          if (start === null || end === undefined) return;
          const dx = end - start;
          if (Math.abs(dx) > 40) go(state.current + (dx < 0 ? 1 : -1));
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(state.current - 1);
          if (e.key === "ArrowRight") next();
        }}
      >
        <div
          key={state.n}
          className="slider-fade absolute inset-0"
          role="group"
          aria-roledescription="slide"
          aria-label={L.slide(state.current + 1, total)}
        >
          <Slide slide={slide} />
        </div>

        {/* Desktop: labelled tabs with a progress line, like eskhata.com */}
        <div className="container-site absolute inset-x-0 bottom-0 z-20 hidden grid-cols-3 gap-4 pb-7 md:grid md:px-14">
          {heroSlides.map((s, i) => {
            const active = i === state.current;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={L.goTo(i + 1)}
                aria-current={active}
                onClick={() => go(i)}
                className={cn(
                  "group text-left text-sm font-semibold transition-colors duration-300",
                  active ? "text-foreground" : "text-body hover:text-foreground",
                )}
              >
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-foreground/15">
                  {active && (
                    <span
                      key={state.n}
                      className="slider-progress absolute inset-0 rounded-full bg-primary"
                      onAnimationEnd={next}
                    />
                  )}
                </span>
                <span className="mt-3 block truncate">{s.title}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile: small dots */}
        <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center gap-2 md:hidden">
          {heroSlides.map((s, i) => {
            const active = i === state.current;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={L.goTo(i + 1)}
                aria-current={active}
                onClick={() => go(i)}
                className={cn(
                  "relative h-1.5 overflow-hidden rounded-full transition-all duration-500 ease-soft",
                  active ? "w-7 bg-foreground/15" : "w-1.5 bg-foreground/25",
                )}
              >
                {active && (
                  <span
                    key={state.n}
                    className="slider-progress absolute inset-0 rounded-full bg-primary"
                    onAnimationEnd={next}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
