import { createFileRoute } from "@tanstack/react-router";

import { PageBanner, SectionTitle } from "@/components/site/PageBanner";
import { PhotoCard } from "@/components/site/PhotoCard";
import { credits } from "@/data/site";

export const Route = createFileRoute("/credit")({
  head: () => ({
    meta: [
      { title: "Қарз — Ардо-Капитал" },
      { name: "description", content: "Қарзҳои “Ардо-Капитал”: Тахсил, Хонадон, Оила, Фарзанд, Деҳқон, Мебели дастрас ва дигар маҳсулоти қарзӣ." },
      { property: "og:title", content: "Қарзҳо — Ардо-Капитал" },
      { property: "og:description", content: "Тамоми қарзҳо дар асоси шартҳои «зудӣ, амният ва баргардонидан» дода мешаванд." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CreditPage,
});

function CreditPage() {
  return (
    <>
      <PageBanner title="Қарз" />
      <section className="container-site mt-12">
        <SectionTitle sub="Тамоми қарзҳо дар асоси шартҳои «зудӣ, амният ва баргардонидан» дода мешаванд.">Қарз</SectionTitle>
        <div className="grid gap-6 md:grid-cols-3">
          {credits.map((c, i) => (
            <PhotoCard
              key={c.title}
              title={c.title}
              text={c.text}
              image={c.image}
              to={c.post ? "/news/$slug" : undefined}
              params={c.post ? { slug: c.post } : undefined}
              className={i % 4 === 0 || i % 4 === 3 ? "md:col-span-2" : ""}
            />
          ))}
        </div>
      </section>
    </>
  );
}
