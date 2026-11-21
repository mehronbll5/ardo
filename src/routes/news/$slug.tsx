import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock } from "lucide-react";

import { PageBanner } from "@/components/site/PageBanner";
import { posts } from "@/data/site";

export const Route = createFileRoute("/news/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.post.title} — Ардо-Капитал` : "Ахборот — Ардо-Капитал";
    const description = loaderData?.post.excerpt ?? "Навигариҳои Ардо-Капитал";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-site py-24 text-center">
      <h1 className="text-2xl font-bold">Ахбор ёфт нашуд</h1>
      <Link to="/news" className="mt-4 inline-block text-primary underline">Ҳамаи ахборот</Link>
    </div>
  ),
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData();
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 4);

  return (
    <>
      <PageBanner title="Ахборот" />
      <section className="container-site mt-12 grid gap-10 lg:grid-cols-[1fr_300px]">
        <article>
          <img src={post.image} alt={post.title} className="w-full rounded-3xl" />
          <span className="mt-5 flex items-center gap-1.5 text-sm text-muted-foreground"><Clock className="h-4 w-4 text-primary" />{post.date}</span>
          <h1 className="mt-2 text-3xl font-bold">{post.title}</h1>
          <div className="mt-6 space-y-4 leading-relaxed">
            {post.body.map((b, i) => {
              if (b.type === "h") return <h2 key={i} className="pt-2 text-xl font-bold text-primary">{b.text}</h2>;
              if (b.type === "list")
                return (
                  <ul key={i} className="list-disc space-y-2 pl-6">
                    {b.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                );
              return <p key={i}>{b.label && <b>{b.label} </b>}{b.text}</p>;
            })}
          </div>
        </article>
        <aside>
          <h3 className="mb-4 text-lg font-bold">Дигар ахборот</h3>
          <div className="space-y-4">
            {others.map((p) => (
              <Link key={p.slug} to="/news/$slug" params={{ slug: p.slug }} className="group flex gap-3">
                <img src={p.image} alt={p.title} loading="lazy" className="h-16 w-24 shrink-0 rounded object-cover" />
                <div>
                  <span className="text-xs text-muted-foreground">{p.date}</span>
                  <p className="text-sm font-semibold leading-snug group-hover:text-primary">{p.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </aside>
      </section>
    </>
  );
}
