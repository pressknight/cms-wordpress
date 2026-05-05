import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/site/PageHero";
import { Services } from "@/components/site/Services";
import { CtaBlockSection } from "@/components/site/CtaBlock";
import { buildMeta } from "@/lib/seo";

const TITLE = "Services | Ai PressKnight Web Development & Design Studio";
const DESCRIPTION =
  "Premium web development, brand & UI design, performance optimization and SEO services for ambitious global brands.";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () =>
    buildMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/services",
      keywords:
        "web development services, ui ux design, seo optimization, performance tuning, wordpress development, react development",
    }),
});

function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="What we do"
        title="Services built for ambitious brands"
        description="From engineering to design — end-to-end teams that ship premium digital products."
      />
      <Services />
      <CtaBlockSection blockKey="default" />
    </PageShell>
  );
}
