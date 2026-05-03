import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { buildMeta, SITE } from "@/lib/seo";

// Lazy-load below-the-fold sections to keep them out of the main bundle.
// This reduces unused JS on initial page load while preserving UX.
const LogoMarquee = lazy(() =>
  import("@/components/site/LogoMarquee").then((m) => ({ default: m.LogoMarquee })),
);
const Stats = lazy(() =>
  import("@/components/site/Stats").then((m) => ({ default: m.Stats })),
);
const Services = lazy(() =>
  import("@/components/site/Services").then((m) => ({ default: m.Services })),
);
const Portfolio = lazy(() =>
  import("@/components/site/Portfolio").then((m) => ({ default: m.Portfolio })),
);
const WhyUs = lazy(() =>
  import("@/components/site/WhyUs").then((m) => ({ default: m.WhyUs })),
);
const Process = lazy(() =>
  import("@/components/site/Process").then((m) => ({ default: m.Process })),
);
const Testimonials = lazy(() =>
  import("@/components/site/Testimonials").then((m) => ({ default: m.Testimonials })),
);
const Team = lazy(() =>
  import("@/components/site/Team").then((m) => ({ default: m.Team })),
);
const Contact = lazy(() =>
  import("@/components/site/Contact").then((m) => ({ default: m.Contact })),
);
const Footer = lazy(() =>
  import("@/components/site/Footer").then((m) => ({ default: m.Footer })),
);

const TITLE = "Ai PressKnight | Premium Web Development Agency & Design Studio";
const DESCRIPTION =
  "Ai PressKnight is a global web development agency building premium, high-performance websites, custom WordPress, and SEO-optimized digital experiences for ambitious brands worldwide.";
const KEYWORDS =
  "web development agency, premium web design, custom website development, wordpress development, headless cms, seo optimization, ui ux design studio, react development, next.js agency, ecommerce website, landing page design, performance optimization, international web agency";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => {
    const base = buildMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      type: "website",
      keywords: KEYWORDS,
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
            inLanguage: "en",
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
        <Suspense fallback={null}>
          <LogoMarquee />
          <Stats />
          <Services />
          <Portfolio />
          <WhyUs />
          <Process />
          <Testimonials />
          <Team />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
