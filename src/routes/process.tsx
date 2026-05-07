import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/site/PageHero";
import { Process } from "@/components/site/Process";
import { WhyUs } from "@/components/site/WhyUs";
import { CtaBlockSection } from "@/components/site/CtaBlock";
import { breadcrumbJsonLd, buildMeta } from "@/lib/seo";

const TITLE = "Our Process | Ai PressKnight";
const DESCRIPTION =
  "How we work — a transparent, four-phase process designed for clarity, predictable timelines and outcomes you can measure.";

export const Route = createFileRoute("/process")({
  component: ProcessPage,
  head: () => {
    const base = buildMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/process",
      keywords: "web development process, agency workflow, project methodology, design process",
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(breadcrumbJsonLd([{ name: "Process", path: "/process" }])),
        },
      ],
    };
  },
});

function ProcessPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="How we work"
        title="A transparent, predictable process"
        description="Four phases, clear deliverables and weekly check-ins — so you always know exactly where your project stands."
      />
      <Process />
      <WhyUs />
      <CtaBlockSection blockKey="default" />
    </PageShell>
  );
}
