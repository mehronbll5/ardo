import { createFileRoute } from "@tanstack/react-router";

import { Advantages } from "@/components/site/home/Advantages";
import { CtaBlock } from "@/components/site/home/CtaBlock";
import { HeroSlider } from "@/components/site/home/HeroSlider";
import { Hero } from "@/components/site/home/Hero";
import { MobileBanking } from "@/components/site/home/MobileBanking";
import { News } from "@/components/site/home/News";
import { Products } from "@/components/site/home/Products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ардо-Капитал — қарзҳо, пасандозҳо ва бонки мобилӣ" },
      { name: "description", content: "ҶСП ТАҚХ “Ардо-Капитал”: қарзҳо, пасандозҳо то 15% солона, интиқоли байналмилалӣ, бонки мобилӣ ва қурби асъор." },
      { property: "og:title", content: "Ардо-Капитал — молияи оқилона барои ояндаи шумо" },
      { property: "og:description", content: "Қарзҳо, пасандозҳо, интиқоли маблағ ва бонки мобилӣ аз “Ардо-Капитал”." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <HeroSlider />
      <Hero />
      <Products />
      <Advantages />
      <MobileBanking />
      <News />
      <CtaBlock />
    </>
  );
}
