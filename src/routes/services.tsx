import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/site/PageHero";
import { Services } from "@/components/site/Services";
import { CtaBlockSection } from "@/components/site/CtaBlock";
import { breadcrumbJsonLd, buildMeta, SITE } from "@/lib/seo";

const TITLE = "Services | Ai PressKnight Web Development & Design Studio";
const DESCRIPTION =
  "Premium web development, brand & UI design, performance optimization and SEO services for ambitious global brands.";

const SERVICE_LIST: Array<{ slug: string; name: string }> = [
  { slug: "web-development", name: "Web Development" },
  { slug: "ai-development", name: "AI Development" },
  { slug: "mobile-app-development", name: "Mobile App Development" },
  { slug: "saas-design", name: "SaaS Design" },
  { slug: "wordpress-development", name: "WordPress Development" },
  { slug: "shopify-store", name: "Shopify Store" },
  { slug: "graphic-design", name: "Graphic Design" },
];

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => {
    const base = buildMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/services",
      keywords:
        "web development services, ui ux design, seo optimization, performance tuning, wordpress development, react development, ai development, shopify, mobile app development",
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Ai PressKnight Services",
            itemListElement: SERVICE_LIST.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${SITE.origin}/services/${s.slug}`,
              name: s.name,
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([{ name: "Services", path: "/services" }]),
          ),
        },
      ],
    };
  },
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
