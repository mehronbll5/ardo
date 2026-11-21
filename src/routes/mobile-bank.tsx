import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";

import appApple from "@/assets/ardo/app-apple.png";
import appGoogle from "@/assets/ardo/app-google.png";
import mobPhoto from "@/assets/ardo/mob-1.jpg";
import phones from "@/assets/ardo/slide-bg.png";
import { PageBanner, SectionTitle } from "@/components/site/PageBanner";
import { mobileBenefits, mobileCategories, social } from "@/data/site";

const categories = mobileCategories;
const benefits = mobileBenefits;

function AppBadges() {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={social.appStore} target="_blank" rel="noreferrer"><img src={appApple} alt="Download on the App Store" className="h-12 w-auto" /></a>
      <a href={social.googlePlay} target="_blank" rel="noreferrer"><img src={appGoogle} alt="Get it on Google Play" className="h-12 w-auto" /></a>
    </div>
  );
}

export const Route = createFileRoute("/mobile-bank")({
  head: () => ({
    meta: [
      { title: "Бонки мобилӣ — Ардо-Капитал" },
      { name: "description", content: "Барномаи бонки мобилии “Ардо-Капитал”: пардохти хизматрасонӣ, ҳамёни электронӣ ва интиқол бе камиссия." },
      { property: "og:title", content: "Бонки мобилӣ — Ардо-Капитал" },
      { property: "og:description", content: "Аз хона набаромада пардохтҳои худро бо бонки мобилӣ амалӣ намоед." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MobileBankPage,
});

function MobileBankPage() {
  return (
    <>
      <PageBanner title="Бонки мобилӣ" />
      <section className="container-site mt-12">
        <SectionTitle>Бонки мобилӣ</SectionTitle>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <ul className="space-y-3">
            {categories.map((c) => (
              <li key={c} className="flex items-center gap-3 text-sm font-semibold"><CheckCircle2 className="h-4 w-4 text-primary" />{c}</li>
            ))}
          </ul>
          <img src={mobPhoto} alt="Пардохт бо бонки мобилӣ" className="w-full rounded-3xl object-cover" />
        </div>
        <div className="mt-14 grid items-center gap-10 md:grid-cols-2">
          <div className="flex justify-center"><img src={phones} alt="Барномаи Ардо-Капитал" className="w-full max-w-sm" /></div>
          <div className="space-y-6">
            {benefits.map((b) => (
              <div key={b.title}>
                <h3 className="font-bold text-primary">{b.title}</h3>
                <p className="mt-1 text-sm font-medium">{b.text}</p>
              </div>
            ))}
            <AppBadges />
          </div>
        </div>
      </section>
    </>
  );
}
