import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";

import { PageBanner } from "@/components/site/PageBanner";
import { posts } from "@/data/site";

export const Route = createFileRoute("/news/")({
  head: () => ({
    meta: [
      { title: "Ҳамаи ахборот — Ардо-Капитал" },
      { name: "description", content: "Навигариҳо ва эълонҳои ТАҚХ “Ардо-Капитал”: маҳсулоти нави қарзӣ, бонки мобилӣ ва чорабиниҳо." },
      { property: "og:title", content: "Ахборот — Ардо-Капитал" },
      { property: "og:description", content: "Ҳамаи навигариҳои “Ардо-Капитал”." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  return (
    <>
      <PageBanner title="Ҳамаи ахборот" />
      <section className="container-site mt-12 grid gap-8 md:grid-cols-2">
        {posts.map((p) => (
          <Link key={p.slug} to="/news/$slug" params={{ slug: p.slug }} className="group overflow-hidden rounded-3xl border border-border bg-card transition-shadow hover:shadow-soft">
            <img src={p.image} alt={p.title} loading="lazy" className="aspect-[16/9] w-full object-cover" />
            <div className="p-5">
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground"><Clock className="h-3.5 w-3.5 text-primary" />{p.date}</span>
              <h2 className="mt-2 text-xl font-bold group-hover:text-primary">{p.title}</h2>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.excerpt}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-primary">Муфассал →</span>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
