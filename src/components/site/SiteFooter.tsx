import { Link } from "@tanstack/react-router";
import { ArrowUp, Clock, Facebook, Instagram, Mail, MapPin, Phone, Send, ShieldCheck, Youtube } from "lucide-react";

import appApple from "@/assets/ardo/app-apple.png";
import appGoogle from "@/assets/ardo/app-google.png";
import logo from "@/assets/ardo/logo.svg";
import { companyIntro, contacts, social, tariffsPdf } from "@/data/site";
import { Rings } from "./PageBanner";

const socials = [
  { href: social.facebook, label: "Facebook", Icon: Facebook },
  { href: social.instagram, label: "Instagram", Icon: Instagram },
  { href: social.youtube, label: "YouTube", Icon: Youtube },
  { href: social.telegram, label: "Telegram", Icon: Send },
];

const linkClass = "text-sm font-medium text-on-dark-muted transition-colors hover:text-on-dark";

export function SiteFooter() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-footer text-footer-foreground">
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />
      <Rings className="-bottom-40 -left-40 h-[520px] w-[520px] text-on-dark" />
      <div className="container-site relative pb-8 pt-16 md:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <img src={logo} alt="Ardo-Capital" className="h-7 w-auto brightness-0 invert" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-on-dark-muted">{companyIntro}</p>
            <div className="mt-6 flex gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="glass-dark grid h-11 w-11 place-items-center rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:bg-background hover:text-primary"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em]">Хизматрасониҳо</h3>
            <ul className="mt-5 space-y-3">
              <li><Link to="/credit" className={linkClass}>Қарз</Link></li>
              <li><Link to="/deposits" className={linkClass}>Пасандозҳо</Link></li>
              <li><Link to="/transfer" className={linkClass}>Интиқоли байналмилалӣ</Link></li>
              <li><Link to="/mobile-bank" className={linkClass}>Бонки мобилӣ</Link></li>
              <li><a href={tariffsPdf} target="_blank" rel="noreferrer" className={linkClass}>Тарофаҳо</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em]">Ширкат</h3>
            <ul className="mt-5 space-y-3">
              <li><Link to="/about" className={linkClass}>Дар бораи мо</Link></li>
              <li><Link to="/mhb" className={linkClass}>МХМХ</Link></li>
              <li><Link to="/news" className={linkClass}>Ахборот</Link></li>
              <li><Link to="/vacancies" className={linkClass}>Эълонҳо</Link></li>
              <li><Link to="/reports" className={linkClass}>Хисоботхо</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em]">Алоқа бо мо</h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li className="flex gap-3 text-on-dark-muted"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{contacts.address}</li>
              <li><a href={contacts.phone1Href} className={`flex gap-3 ${linkClass}`}><Phone className="mt-0.5 h-4 w-4 shrink-0" />{contacts.phone1}</a></li>
              <li><a href={contacts.phone2Href} className={`flex gap-3 ${linkClass}`}><Phone className="mt-0.5 h-4 w-4 shrink-0" />{contacts.phone2}</a></li>
              <li><a href={`mailto:${contacts.email}`} className={`flex gap-3 ${linkClass}`}><Mail className="mt-0.5 h-4 w-4 shrink-0" />{contacts.email}</a></li>
              <li className="flex gap-3 text-on-dark-muted"><Clock className="mt-0.5 h-4 w-4 shrink-0" />{contacts.hours}</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={social.appStore} target="_blank" rel="noreferrer" className="transition-transform hover:-translate-y-0.5"><img src={appApple} alt="App Store" className="h-10 w-auto" /></a>
              <a href={social.googlePlay} target="_blank" rel="noreferrer" className="transition-transform hover:-translate-y-0.5"><img src={appGoogle} alt="Google Play" className="h-10 w-auto" /></a>
            </div>
          </div>
        </div>

        <div className="glass-dark mt-14 flex items-start gap-3 rounded-2xl p-4 text-sm">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
          <p className="text-on-dark-muted">
            <span className="font-bold text-on-dark">{contacts.trustPhone}</span> — {contacts.trustNote}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-glass-border pt-6 text-xs text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© 2022 ArdoCapital. Ҳамаи ҳуқуқҳо ҳифз шудаанд.</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-2 self-start font-semibold text-on-dark transition-colors sm:self-auto"
          >
            Ба боло
            <span className="glass-dark grid h-9 w-9 place-items-center rounded-full transition-transform duration-300 group-hover:-translate-y-1">
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
