import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";

import about1 from "@/assets/ardo/about-1.jpg";
import about2 from "@/assets/ardo/about-2.jpg";
import about3 from "@/assets/ardo/about-3.jpg";
import aboutMain from "@/assets/ardo/about-main.jpg";
import license from "@/assets/ardo/license.jpg";
import { PageBanner } from "@/components/site/PageBanner";
import { PhotoCard } from "@/components/site/PhotoCard";

const values = [
  { title: "Рушди ҳаррӯза", text: "Мо ҳар як дақиқаи кори худро ба рушди мизоҷонамон мебахшем. Бо кӯмак ба шумо, мо дар якҷоягӣ бо шумо мустаҳкамтар мешавем.", image: about1 },
  { title: "Сохтани эътимод", text: "Арзиши асосии ширкати мо аз он иборат аст, ки хидмати баландтаринро барои эҷоди эътимоди комил ба ҳар як муштарӣ фароҳам орад.", image: about2 },
  { title: "Мо бо шумо якҷоя кор мекунем", text: "Мо ҳар як муштариро мешиносем ва ба ӯ дар расидан ба ҳадафҳои худ кумак мекунем. Мо ҳар рӯз ва якҷоя бо шумо барои натиҷаи умумӣ кор мекунем.", image: about3 },
];

const U = "https://ardocapital.tj/wp-content/uploads";
const audits = [
  { year: "2019", href: `${U}/2018/02/Хулосаи-Аудитори-1.pdf` },
  { year: "2020", href: `${U}/2021/07/ARDO-CAPITAL-аудит-2020.pdf` },
  { year: "2021", href: `${U}/2022/07/Хисоботи-Аудитори.pdf` },
  { year: "2022", href: `${U}/2018/02/Хулосаи-аудит-2022-сол-2.pdf` },
  { year: "2023", href: `${U}/2025/06/File.pdf` },
];

const videos = [
  { id: "PPOunHpvUF8", title: "ЧСП ТАКХ Ардо-Капитал" },
  { id: "MqEcSdMlkUY", title: "Global Money Week Ardo Capital" },
  { id: "o4QRHMVN0QQ", title: "ARDO CAPITAL" },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Дар бораи мо — Ардо-Капитал" },
      { name: "description", content: "ҶСП “Ардо-Капитал” аз соли 2018 бо иҷозатномаи Бонки миллии Тоҷикистон № НБТ 0000088 фаъолият мекунад." },
      { property: "og:title", content: "Дар бораи мо — Ардо-Капитал" },
      { property: "og:description", content: "Таърих, арзишҳо ва ҳисоботҳои аудитории “Ардо-Капитал”." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageBanner title="Дар бораи мо" />
      <section className="container-site mt-12 grid items-center gap-10 md:grid-cols-2">
        <div className="space-y-4 text-sm font-semibold leading-relaxed">
          <h2 className="text-lg font-bold">Дар Бораи Мо</h2>
          <p>ҶСП “Ардо-Капитал” аз 15-уми феврали соли 2018 дар асоси иҷозатномаи Бонки миллии Тоҷикистон амал мекунад.</p>
          <p>
            <b>Намуди:</b> Ҷамъияти саҳомии пӯшида<br />
            <b>Иҷозатнома:</b> № НБТ 0000088 аз 15.02.2018<br />
            <b>Соли таъсис:</b> 2015
          </p>
        </div>
        <img src={aboutMain} alt="Ардо-Капитал" className="w-full rounded-3xl object-cover" />
      </section>

      <section className="container-site mt-12 grid gap-6 md:grid-cols-3">
        {values.map((v) => <PhotoCard key={v.title} {...v} className="h-72" />)}
      </section>

      <section className="container-site mt-14 grid gap-10 md:grid-cols-[220px_1fr]">
        <a href={license} target="_blank" rel="noreferrer">
          <img src={license} alt="Иҷозатномаи НБТ" className="w-full rounded-2xl border border-border shadow-soft" />
        </a>
        <div className="grid content-start gap-4 sm:grid-cols-2">
          {audits.map((a) => (
            <a key={a.year} href={a.href} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-3xl border border-border p-4 transition-colors hover:border-primary hover:bg-accent">
              <FileText className="h-8 w-8 shrink-0 text-primary" />
              <span className="text-sm"><b className="block text-primary">ҲИСОБОТИ МУСТАҚИЛ</b>АУДИТОР БАРОИ {a.year}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="container-site mt-14">
        <h2 className="mb-8 text-center text-3xl font-bold">Таърих</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {videos.map((v) => (
            <div key={v.id} className="aspect-video overflow-hidden rounded-3xl bg-muted">
              <iframe className="h-full w-full" src={`https://www.youtube.com/embed/${v.id}`} title={v.title} loading="lazy" allowFullScreen />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
