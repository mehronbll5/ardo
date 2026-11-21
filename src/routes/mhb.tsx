import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, User } from "lucide-react";

import a1 from "@/assets/ardo/mhb1-1.jpg";
import a2 from "@/assets/ardo/mhb1-2.jpg";
import a3 from "@/assets/ardo/mhb1-3.jpg";
import a4 from "@/assets/ardo/mhb1-4.jpg";
import b1 from "@/assets/ardo/mhb2-1.jpg";
import b2 from "@/assets/ardo/mhb2-2.jpg";
import b3 from "@/assets/ardo/mhb2-3.jpg";
import b4 from "@/assets/ardo/mhb2-4.jpg";
import b5 from "@/assets/ardo/mhb2-5.jpg";
import { PageBanner } from "@/components/site/PageBanner";

const branches = [
  {
    name: "МХМХ №1",
    address: "ш. Душанбе, н. Сино, кӯчаи Маяковский, маҳаллаи 33",
    phones: [{ label: "(+992) 44 601-01-28", href: "tel:+992446010128" }, { label: "(+992) 93 336 5085", href: "tel:+992933365085" }],
    manager: "Холиқова Бибизайнаб Муҳаббатовна",
    photos: [a1, a2, a3, a4],
  },
  {
    name: "МХМХ №2",
    address: "ш. Хуҷанд, кӯчаи И. Сомонӣ 203Б",
    phones: [{ label: "(+992) 92 865 10 13", href: "tel:+992928651013" }],
    manager: "Холматов Олимҷон Ҳотамҷонович",
    photos: [b1, b2, b3, b4, b5],
  },
];

export const Route = createFileRoute("/mhb")({
  head: () => ({
    meta: [
      { title: "МХМХ — марказҳои хизматрасонии Ардо-Капитал" },
      { name: "description", content: "Марказҳои хизматрасонии маблағгузории хурди “Ардо-Капитал” дар Душанбе ва Хуҷанд: суроға, телефон ва мудир." },
      { property: "og:title", content: "МХМХ — Ардо-Капитал" },
      { property: "og:description", content: "Марказҳои хизматрасонӣ дар ш. Душанбе ва ш. Хуҷанд." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MhbPage,
});

function MhbPage() {
  return (
    <>
      <PageBanner title="МХМХ" />
      <section className="container-site mt-12">
        <h2 className="mx-auto mb-12 max-w-3xl text-center text-lg font-bold uppercase text-primary">
          Маркази хизматрасонии маблағгузории хурди Ташкилоти амонатии қарзии хурди “Ардо-Капитал”
        </h2>
        <div className="space-y-14">
          {branches.map((b) => (
            <div key={b.name}>
              <div className="mb-6 rounded-3xl bg-brand-soft p-5 text-sm">
                <h3 className="mb-3 text-2xl font-bold text-primary">{b.name}</h3>
                <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-primary" />{b.address}</p>
                <p className="mt-2 flex flex-wrap gap-2"><Phone className="h-4 w-4 text-primary" />{b.phones.map((p) => <a key={p.href} href={p.href} className="hover:text-primary">{p.label}</a>)}</p>
                <p className="mt-2 flex gap-2"><User className="h-4 w-4 text-primary" />Мудир: {b.manager}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {b.photos.map((src, i) => (
                  <a key={src} href={src} target="_blank" rel="noreferrer" className="overflow-hidden rounded-3xl">
                    <img src={src} alt={`${b.name} — акс ${i + 1}`} loading="lazy" className="aspect-[570/435] w-full object-cover transition-transform hover:scale-105" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
