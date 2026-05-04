import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Team } from "@/components/site/Team";
import { Stats } from "@/components/site/Stats";
import { WhyUs } from "@/components/site/WhyUs";
import { CtaBlockSection } from "@/components/site/CtaBlock";
import { buildMeta } from "@/lib/seo";

const TITLE = "About Us | Ai PressKnight Web Studio";
const DESCRIPTION =
  "Meet the Ai PressKnight team — engineers, designers and strategists building premium digital experiences for ambitious brands worldwide.";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () =>
    buildMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/about",
      keywords: "about ai pressknight, web agency team, design studio, web development experts",
    }),
});

function AboutPage() {
  return (
    <PageShell>
      <Stats />
      <Team />
      <WhyUs />
      <CtaBlockSection blockKey="default" />
    </PageShell>
  );
}
