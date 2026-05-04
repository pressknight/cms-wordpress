import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Process } from "@/components/site/Process";
import { WhyUs } from "@/components/site/WhyUs";
import { CtaBlockSection } from "@/components/site/CtaBlock";
import { buildMeta } from "@/lib/seo";

const TITLE = "Our Process | Ai PressKnight";
const DESCRIPTION =
  "How we work — a transparent, four-phase process designed for clarity, predictable timelines and outcomes you can measure.";

export const Route = createFileRoute("/process")({
  component: ProcessPage,
  head: () =>
    buildMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/process",
      keywords: "web development process, agency workflow, project methodology, design process",
    }),
});

function ProcessPage() {
  return (
    <PageShell>
      <Process />
      <WhyUs />
      <CtaBlockSection blockKey="default" />
    </PageShell>
  );
}
