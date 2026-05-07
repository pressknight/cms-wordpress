import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/site/PageHero";
import { Team } from "@/components/site/Team";
import { Stats } from "@/components/site/Stats";
import { WhyUs } from "@/components/site/WhyUs";
import { CtaBlockSection } from "@/components/site/CtaBlock";
import { breadcrumbJsonLd, buildMeta } from "@/lib/seo";

const TITLE = "About Us | Ai PressKnight Web Studio";
const DESCRIPTION =
  "Meet the Ai PressKnight team — engineers, designers and strategists building premium digital experiences for ambitious brands worldwide.";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => {
    const base = buildMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/about",
      keywords: "about ai pressknight, web agency team, design studio, web development experts",
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(breadcrumbJsonLd([{ name: "About", path: "/about" }])),
        },
      ],
    };
  },
});

function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About us"
        title="Crafting premium digital experiences"
        description="A small, senior team of engineers, designers and strategists partnering with ambitious brands worldwide."
      />
      <Stats />
      <Team />
      <WhyUs />
      <CtaBlockSection blockKey="default" />
    </PageShell>
  );
}
