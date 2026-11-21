import { createFileRoute } from "@tanstack/react-router";

import trContact from "@/assets/ardo/tr-contact.png";
import trTkb from "@/assets/ardo/tr-tkb.jpg";
import trUnistream from "@/assets/ardo/tr-unistream.jpg";
import { PageBanner, SectionTitle } from "@/components/site/PageBanner";

const systems = [
  { name: "Contact", text: "Интиқоли пулҳои байналмилалӣ ва маҳаллӣ ба оила ва дӯстон бо истифода аз системаи Contact", image: trContact },
  { name: "Unistream", text: "Интиқоли пулҳои байналмилалӣ ва маҳаллӣ ба оила ва дӯстон бо истифода аз системаи Unistream", image: trUnistream },
  { name: "ТКБ", text: "Интиқол аз ТКБ ба ҷои дилхоҳи ҷаҳон", image: trTkb },
];

export const Route = createFileRoute("/transfer")({
  head: () => ({
    meta: [
      { title: "Интиқоли байналмилалӣ — Ардо-Капитал" },
      { name: "description", content: "Интиқоли пулҳои байналмилалӣ ва маҳаллӣ тавассути Contact, Unistream ва ТКБ дар “Ардо-Капитал”." },
      { property: "og:title", content: "Интиқоли байналмилалӣ — Ардо-Капитал" },
      { property: "og:description", content: "Интиқоли маблағ ба оила ва дӯстон ба ҷои дилхоҳи ҷаҳон." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TransferPage,
});

function TransferPage() {
  return (
    <>
      <PageBanner title="Интиқоли байналмилалӣ" />
      <section className="container-site mt-12">
        <SectionTitle>Интиқоли байналмилалӣ</SectionTitle>
        <div className="grid gap-6 md:grid-cols-3">
          {systems.map((s) => (
            <article key={s.name} className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
              <img src={s.image} alt={s.name} loading="lazy" className="h-56 w-full object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-bold text-primary">{s.name}</h3>
                <p className="mt-2 text-sm font-medium">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
