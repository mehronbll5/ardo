import { createFileRoute } from "@tanstack/react-router";

import vacAudit from "@/assets/ardo/vac-audit.jpg";
import { PageBanner, SectionTitle } from "@/components/site/PageBanner";
import { PhotoCard } from "@/components/site/PhotoCard";

export const Route = createFileRoute("/vacancies")({
  head: () => ({
    meta: [
      { title: "Эълонҳо ва вазифаҳои холӣ — Ардо-Капитал" },
      { name: "description", content: "Вазифаҳои холӣ дар ҶСП ТАҚХ “Ардо-Капитал”: аудити дохилӣ." },
      { property: "og:title", content: "Вазифаҳои холӣ — Ардо-Капитал" },
      { property: "og:description", content: "Эълонҳо ва ҷойҳои кории холӣ дар “Ардо-Капитал”." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VacanciesPage,
});

function VacanciesPage() {
  return (
    <>
      <PageBanner title="Эълонҳо" />
      <section className="container-site mt-12">
        <SectionTitle>Вазифаҳои холӣ</SectionTitle>
        <div className="mx-auto max-w-3xl">
          <PhotoCard title="Аудит" text="Аудити дохилӣ" image={vacAudit} className="h-80" />
        </div>
      </section>
    </>
  );
}
