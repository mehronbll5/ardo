import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";

import { PageBanner, SectionTitle } from "@/components/site/PageBanner";

const reports = [
  { title: "Ташкилоти амонатии қарзии хурди “Ардо капитал” ҳисоботи молиявии соли 2023", href: "https://ardocapital.tj/wp-content/uploads/2024/06/File0002.pdf" },
  { title: "Ҳисобот оид ба ҳолати молиявӣ 2023", href: "https://ardocapital.tj/wp-content/uploads/2024/06/File0003.pdf" },
];

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Ҳисоботҳо — Ардо-Капитал" },
      { name: "description", content: "Ҳисоботҳои молиявии ТАҚХ “Ардо-Капитал” барои соли 2023." },
      { property: "og:title", content: "Ҳисоботҳои молиявӣ — Ардо-Капитал" },
      { property: "og:description", content: "Ҳисоботи молиявӣ ва ҳолати молиявии “Ардо-Капитал”." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReportsPage,
});

function ReportsPage() {
  return (
    <>
      <PageBanner title="Ҳисоботҳо" />
      <section className="container-site mt-12 max-w-3xl">
        <SectionTitle>Ҳисоботҳои молиявӣ</SectionTitle>
        <div className="space-y-4">
          {reports.map((r) => (
            <a key={r.href} href={r.href} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-3xl border border-border p-5 font-semibold transition-colors hover:border-primary hover:bg-accent hover:text-primary">
              <FileText className="h-8 w-8 shrink-0 text-primary" />{r.title}
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
