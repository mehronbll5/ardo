import { createFileRoute } from "@tanstack/react-router";

import dep1 from "@/assets/ardo/dep-1.jpg";
import dep2 from "@/assets/ardo/dep-2.jpg";
import { PageBanner, SectionTitle } from "@/components/site/PageBanner";
import { PhotoCard } from "@/components/site/PhotoCard";
import { depositRates, deposits } from "@/data/site";

export const Route = createFileRoute("/deposits")({
  head: () => ({
    meta: [
      { title: "Пасандозҳо — Ардо-Капитал" },
      { name: "description", content: "Пасандозҳо ба шахсони воқеӣ ва ҳуқуқӣ бо сомонӣ ва доллари ИМА — то 15% солона." },
      { property: "og:title", content: "Пасандозҳо — Ардо-Капитал" },
      { property: "og:description", content: "Амонатҳои мӯҳлатнок бо сомонӣ ва доллар, пардохти фоизҳо ҳар моҳ." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DepositsPage,
});

function DepositsPage() {
  return (
    <>
      <PageBanner title="Пасандозҳо" />
      <section className="container-site mt-12">
        <SectionTitle sub="Ба шахсони воқеӣ ва ҳуқуқӣ:">Пасандозҳо</SectionTitle>
        <div className="grid gap-6 md:grid-cols-2">
          {[{ img: dep1, items: depositRates.slice(0, 2), alt: "Пасандозҳо бо асъори миллӣ" }, { img: dep2, items: depositRates.slice(2), alt: "Пасандозҳо бо доллари ИМА" }].map((col) => (
            <div key={col.alt} className="overflow-hidden rounded-3xl border border-border">
              <img src={col.img} alt={col.alt} className="w-full" />
              <div className="space-y-4 p-5 text-sm">
                {col.items.map((r) => (
                  <div key={r.title}>
                    <p className="font-bold text-primary">{r.title}</p>
                    <p className="font-semibold">{r.rates}</p>
                    {r.notes.map((n) => <p key={n} className="text-muted-foreground">— {n}</p>)}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {deposits.map((d) => <PhotoCard key={d.title} {...d} className="h-72" />)}
        </div>

        <div className="mt-12 rounded-3xl bg-brand-soft p-6 text-sm leading-relaxed">
          <p>Амонатҳои шумо тибқи Қонуни Ҷумҳурии Тоҷикистон “Дар бораи суғуртаи амонату пасандозҳо” № 1961 аз санаи 15.02.2023 сол суғурта карда мешавад.</p>
          <p className="mt-4 font-bold">Маълумот барои тамос:</p>
          <p>Суроға: Ҷумҳурии Тоҷикистон, 734025, ш. Душанбе, кӯч. Маяковский 77/2</p>
          <p>Сомонаи Хазина: <a href="http://www.idif.tj/" target="_blank" rel="noreferrer" className="text-primary underline">www.idif.tj</a></p>
          <p>Телефон барои тамос: +992 44 600-32-45</p>
          <p>Суроғаи электронӣ: info@idif.tj</p>
        </div>
      </section>
    </>
  );
}
