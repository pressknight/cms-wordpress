import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Contact } from "@/components/site/Contact";
import { buildMeta } from "@/lib/seo";

const TITLE = "Contact Ai PressKnight | Start a Web Project";
const DESCRIPTION =
  "Tell us about your project. We reply within 24 hours with a clear plan, timeline and quote. Based in Dhaka, Bangladesh — serving clients worldwide.";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () =>
    buildMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/contact",
      keywords:
        "contact ai pressknight, hire web development agency, project inquiry, web design quote, dhaka bangladesh web agency",
    }),
});

function ContactPage() {
  return (
    <PageShell>
      <Contact />
    </PageShell>
  );
}
