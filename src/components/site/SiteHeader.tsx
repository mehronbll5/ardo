import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Building2,
  Calculator,
  ChevronDown,
  FileBarChart2,
  FileText,
  Globe2,
  HandCoins,
  Megaphone,
  Menu,
  Phone,
  PiggyBank,
  Search,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

import logo from "@/assets/ardo/logo.svg";
import { Button } from "@/components/ui/button";
import { contacts, languages, nav, tariffsPdf, type NavItem } from "@/data/site";
import { cn } from "@/lib/utils";
import { SearchDialog } from "./SearchDialog";

const icons: Record<string, LucideIcon> = {
  "/about": Building2,
  "/reports": FileBarChart2,
  "/vacancies": Megaphone,
  "/credit": HandCoins,
  "/calculator": Calculator,
  "/deposits": PiggyBank,
  "/transfer": Globe2,
  [tariffsPdf]: FileText,
};

function NavLinkItem({ item, className, children, onClick }: { item: NavItem; className: string; children?: React.ReactNode; onClick?: (() => void) | undefined }) {
  const content = children ?? item.label;
  if (item.to) {
    return (
      <Link
        to={item.to}
        onClick={onClick}
        className={className}
        activeProps={{ "data-active": "true" } as never}
        activeOptions={{ exact: item.to === "/" }}
      >
        {content}
      </Link>
    );
  }
  return (
    <a href={item.href} target="_blank" rel="noreferrer" onClick={onClick} className={className}>
      {content}
    </a>
  );
}

function DropdownItem({ item, onClick }: { item: NavItem; onClick?: (() => void) | undefined }) {
  const Icon = icons[item.to ?? item.href ?? ""] ?? FileText;
  return (
    <NavLinkItem
      item={item}
      onClick={onClick}
      className="group/item flex items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-brand-soft data-[active=true]:bg-brand-soft"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-primary transition-all duration-300 group-hover/item:bg-gradient-primary group-hover/item:text-primary-foreground">
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-bold text-foreground">{item.label}</span>
        {item.desc && <span className="block truncate text-xs font-medium text-muted-foreground">{item.desc}</span>}
      </span>
    </NavLinkItem>
  );
}

/** Drops keyboard focus so a focus-within dropdown closes after a choice. */
const blurActive = () => (document.activeElement as HTMLElement | null)?.blur();

const topItem =
  "relative inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[14px] font-semibold text-body transition-colors hover:bg-brand-soft hover:text-primary data-[active=true]:bg-brand-soft data-[active=true]:text-primary";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const desktopNav = nav.filter((n) => n.to !== "/");

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-4">
      <div
        className={cn(
          "glass-light relative mx-auto flex h-16 max-w-[1240px] items-center gap-2 rounded-2xl pl-4 pr-2 transition-shadow duration-500 md:h-[72px] md:pl-6 md:pr-3",
          scrolled ? "shadow-card" : "shadow-soft",
        )}
      >
        <Link to="/" className="mr-auto shrink-0 xl:mr-4" aria-label="Ardo-Capital — асосӣ">
          <img src={logo} alt="Ardo-Capital" className="h-6 w-auto md:h-7 xl:h-6 2xl:h-7" />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-0.5 xl:flex" aria-label="Менюи асосӣ">
          {desktopNav.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <button type="button" className={topItem} aria-haspopup="true">
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
                </button>
                <div className="invisible absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 ease-soft group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="rounded-3xl border border-border bg-popover p-2 shadow-elevated">
                    {item.children.map((child) => (
                      <DropdownItem key={child.label} item={child} onClick={blurActive} />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLinkItem key={item.label} item={item} className={topItem} />
            ),
          )}
        </nav>

        <div className="group relative hidden md:block">
          <button
            type="button"
            aria-label="Забон"
            aria-haspopup="true"
            className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-bold text-body transition-colors hover:bg-brand-soft hover:text-primary md:h-11"
          >
            <Globe2 className="h-4 w-4" />
            TJ
            <ChevronDown className="h-3 w-3 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
          </button>
          <div className="invisible absolute right-0 top-full z-50 translate-y-2 pt-2 opacity-0 transition-all duration-300 ease-soft group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
            <div className="w-36 rounded-2xl border border-border bg-popover p-1.5 shadow-elevated">
              <span className="flex items-center justify-between rounded-xl bg-brand-soft px-3 py-2 text-sm font-bold text-primary">Тоҷикӣ <span className="text-xs">TJ</span></span>
              {languages.map((l) => (
                <a key={l.label} href={l.href} className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-brand-soft hover:text-primary">
                  {l.label === "RU" ? "Русский" : "English"} <span className="text-xs text-muted-foreground">{l.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Ҷустуҷӯ"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-body transition-colors hover:bg-brand-soft hover:text-primary md:h-11 md:w-11"
        >
          <Search className="h-[18px] w-[18px]" />
        </button>

        <Button asChild variant="gradient" className="hidden sm:inline-flex">
          <Link to="/apply">
            Қарз гирифтан
            <ArrowUpRight className="transition-transform duration-300 group-hover/btn:rotate-45" />
          </Link>
        </Button>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Пӯшидани меню" : "Меню"}
          aria-expanded={open}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-soft text-primary transition-colors hover:bg-brand-tint md:h-11 md:w-11 xl:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {open && (
          <div className="absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-border bg-popover p-3 shadow-elevated animate-in fade-in slide-in-from-top-2 duration-300 xl:hidden">
            <nav className="flex flex-col" aria-label="Менюи мобилӣ">
              {nav.map((item) =>
                item.children ? (
                  <div key={item.label} className="mt-2">
                    <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">{item.label}</p>
                    {item.children.map((child) => (
                      <DropdownItem key={child.label} item={child} onClick={() => setOpen(false)} />
                    ))}
                  </div>
                ) : (
                  <NavLinkItem
                    key={item.label}
                    item={item}
                    onClick={() => setOpen(false)}
                    className="flex h-12 items-center rounded-2xl px-3 text-[15px] font-bold text-foreground transition-colors hover:bg-brand-soft data-[active=true]:bg-brand-soft data-[active=true]:text-primary"
                  />
                ),
              )}
            </nav>
            <div className="mt-3 grid gap-3 border-t border-border pt-4">
              <Button asChild variant="gradient" size="lg" className="w-full">
                <Link to="/apply" onClick={() => setOpen(false)}>
                  Қарз гирифтан <ArrowUpRight />
                </Link>
              </Button>
              <a href={contacts.phone1Href} className="flex items-center gap-3 rounded-2xl bg-brand-soft p-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-background text-primary">
                  <Phone className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-bold text-foreground">{contacts.phone1}</span>
                  <span className="block text-xs font-semibold text-muted-foreground">{contacts.hours}</span>
                </span>
              </a>
              <div className="flex gap-2 md:hidden">
                <span className="flex-1 rounded-full bg-primary py-2 text-center text-xs font-bold text-primary-foreground">TJ</span>
                {languages.map((l) => (
                  <a key={l.label} href={l.href} className="flex-1 rounded-full bg-brand-soft py-2 text-center text-xs font-bold text-primary">
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {open && (
        <button
          type="button"
          aria-label="Пӯшидани меню"
          onClick={() => setOpen(false)}
          className="fixed inset-0 -z-10 bg-overlay backdrop-blur-sm animate-in fade-in xl:hidden"
        />
      )}

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
