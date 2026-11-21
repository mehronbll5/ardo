import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { useState } from "react";

import { PageBanner } from "@/components/site/PageBanner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contacts } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Алоқа бо мо — Ардо-Капитал" },
      { name: "description", content: "Суроға, телефонҳо ва почтаи электронии “Ардо-Капитал”: ш. Душанбе, кӯчаи Малика Собирова 35." },
      { property: "og:title", content: "Алоқа бо мо — Ардо-Капитал" },
      { property: "og:description", content: "Бо мо тамос гиред: +992 44 600 21 21, info@ardocapital.tj." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Паём аз сомона — ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name} <${form.email}>`);
    window.location.href = `mailto:${contacts.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <PageBanner title="Алоқа бо мо" />
      <section className="container-site mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold uppercase md:text-4xl">Алоқа бо мо</h2>
          <p className="mt-5 text-sm font-semibold leading-relaxed">
            Барои гирифтани маълумоти иловагӣ дар бораи хизматрасонӣ ва имкониятҳои мо, паём ирсол кунед, бо телефони мобилӣ ё маълумоти навишташуда тамос гиред
          </p>
          <ul className="mt-6 space-y-4 text-sm font-semibold">
            <li><a href={contacts.mapUrl} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-primary"><MapPin className="h-5 w-5 text-primary" />{contacts.address}</a></li>
            <li><a href={contacts.phone1Href} className="flex gap-3 hover:text-primary"><PhoneCall className="h-5 w-5 text-primary" />{contacts.phone1}</a></li>
            <li><a href={contacts.phone2Href} className="flex gap-3 hover:text-primary"><PhoneCall className="h-5 w-5 text-primary" />{contacts.phone2}</a></li>
            <li><a href={`mailto:${contacts.email}`} className="flex gap-3 hover:text-primary"><Mail className="h-5 w-5 text-primary" />{contacts.email}</a></li>
          </ul>
        </div>
        <iframe title="Харита — Ардо-Капитал" src={contacts.mapEmbed} loading="lazy" className="h-80 w-full rounded-3xl border border-border md:h-full md:min-h-96" />
      </section>

      <section className="mt-16 bg-muted py-14">
        <div className="container-site max-w-2xl">
          <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">Ба мо нависед</h2>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input required placeholder="Ном" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-background" />
              <Input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="bg-background" />
            </div>
            <Textarea required rows={5} placeholder="Паёми шумо" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="bg-background" />
            <div className="text-center">
              <Button type="submit" size="lg" className="rounded-full px-10">Ирсол</Button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
