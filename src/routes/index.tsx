import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { Stats } from "@/components/site/Stats";
import { Services } from "@/components/site/Services";
import { Portfolio } from "@/components/site/Portfolio";
import { WhyUs } from "@/components/site/WhyUs";
import { Process } from "@/components/site/Process";
import { Testimonials } from "@/components/site/Testimonials";
import { Team } from "@/components/site/Team";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { buildMeta, SITE } from "@/lib/seo";

const TITLE = "Ai PressKnight — Premium Web Development Studio";
const DESCRIPTION =
  "Boutique web studio crafting premium, high-performance websites for ambitious brands. Strategy, design, engineering — done right.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => {
    const base = buildMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      type: "website",
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: TITLE,
            url: SITE.origin + "/",
            description: DESCRIPTION,
            isPartOf: { "@id": `${SITE.origin}/#website` },
            primaryImageOfPage: { "@type": "ImageObject", url: SITE.defaultImage },
          }),
        },
      ],
    };
  },
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <LogoMarquee />
        <Stats />
        <Services />
        <Portfolio />
        <WhyUs />
        <Process />
        <Testimonials />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
