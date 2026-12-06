import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { CtaBlockSection } from "@/components/site/CtaBlock";
import { breadcrumbJsonLd, buildMeta, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { getIcon } from "@/lib/icon-map";

interface ServiceDetail {
  slug: string;
  title: string;
  description: string;
  icon: string;
  highlights: string[];
  keywords: string;
}

const SERVICES: Record<string, ServiceDetail> = {
  "web-development": {
    slug: "web-development",
    title: "Web Development",
    description:
      "Production-grade websites and web apps built with React, TanStack and modern edge infrastructure — engineered for speed, scale and conversions.",
    icon: "Code2",
    keywords:
      "web development, react development, tanstack, typescript web apps, edge hosting, performance",
    highlights: [
      "Custom React + TanStack Start architectures",
      "Server-side rendering and edge deployment",
      "Lighthouse 99+ Core Web Vitals tuning",
      "Headless CMS and API integrations",
    ],
  },
  "ai-development": {
    slug: "ai-development",
    title: "AI Development",
    description:
      "Custom AI features, chat assistants, RAG pipelines and LLM-powered workflows integrated directly into your product or website.",
    icon: "Sparkles",
    keywords:
      "ai development, llm integration, rag pipelines, openai gemini, ai assistants, ai automation",
    highlights: [
      "LLM-powered chat & assistants",
      "Retrieval-augmented generation (RAG)",
      "AI-powered search & recommendations",
      "Workflow automation with Lovable AI Gateway",
    ],
  },
  "mobile-app-development": {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    description:
      "Cross-platform mobile experiences with native-quality performance, offline support and pixel-perfect motion design.",
    icon: "Smartphone",
    keywords:
      "mobile app development, react native, cross platform apps, ios android, pwa",
    highlights: [
      "iOS & Android cross-platform builds",
      "Offline-first data sync",
      "Push notifications & deep linking",
      "App Store & Play Store launch support",
    ],
  },
  "saas-design": {
    slug: "saas-design",
    title: "SaaS Design",
    description:
      "End-to-end SaaS product design — from onboarding flows and dashboards to billing and admin panels — built to convert and retain.",
    icon: "Rocket",
    keywords:
      "saas design, product design, dashboard ui, onboarding, b2b saas, ui ux",
    highlights: [
      "Onboarding & activation flows",
      "Data-rich dashboards & analytics",
      "Billing, plans & customer portals",
      "Design systems that scale with the product",
    ],
  },
  "wordpress-development": {
    slug: "wordpress-development",
    title: "WordPress Development",
    description:
      "Custom WordPress themes, headless WordPress builds and WooCommerce stores tuned for speed, SEO and editorial freedom.",
    icon: "Globe",
    keywords:
      "wordpress development, headless wordpress, woocommerce, custom themes, wordpress seo",
    highlights: [
      "Custom themes & block patterns",
      "Headless WordPress with React front-ends",
      "WooCommerce stores & checkout tuning",
      "Editorial workflows & multi-author setups",
    ],
  },
  "shopify-store": {
    slug: "shopify-store",
    title: "Shopify Store",
    description:
      "Conversion-focused Shopify storefronts with custom themes, headless Hydrogen builds and tailored merchandising experiences.",
    icon: "ShoppingBag",
    keywords:
      "shopify store, shopify development, hydrogen, ecommerce design, conversion optimization",
    highlights: [
      "Custom Shopify themes & sections",
      "Headless Hydrogen / Storefront API builds",
      "Subscription & upsell integrations",
      "Performance & checkout conversion tuning",
    ],
  },
  "graphic-design": {
    slug: "graphic-design",
    title: "Graphic Design",
    description:
      "Distinctive brand identities, marketing collateral and visual systems crafted to make ambitious brands unmistakable.",
    icon: "Palette",
    keywords:
      "graphic design, brand identity, logo design, marketing collateral, visual systems",
    highlights: [
      "Logo & brand identity systems",
      "Marketing & social campaign assets",
      "Pitch decks & investor collateral",
      "Print & packaging design",
    ],
  },
};

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICES[params.slug];
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    const title = s
      ? `${s.title} Services | Ai PressKnight Web Studio`
      : "Service | Ai PressKnight";
    const description = s?.description ?? "Premium digital services by Ai PressKnight.";
    const path = `/services/${s?.slug ?? ""}`;
    const base = buildMeta({
      title,
      description,
      path,
      keywords: s?.keywords,
    });
    if (!s) return base;
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            serviceJsonLd({
              title: s.title,
              description: s.description,
              path,
              highlights: s.highlights,
            }),
          ),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            faqJsonLd(path, [
              {
                question: `What does Ai PressKnight's ${s.title} engagement include?`,
                answer: `${s.description} Typical deliverables: ${s.highlights.join(", ")}.`,
              },
              {
                question: `How long does a ${s.title} project take?`,
                answer:
                  "Most engagements run between 4 and 12 weeks depending on scope. We share a detailed timeline within 24 hours of your inquiry.",
              },
              {
                question: `Do you work with international clients for ${s.title}?`,
                answer:
                  "Yes — we partner with brands worldwide. All work is delivered remotely in English with overlapping hours across EU, UK and US time zones.",
              },
            ]),
          ),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Services", path: "/services" },
              { name: s.title, path },
            ]),
          ),
        },
      ],
    };
  },
  component: ServiceDetailPage,
  errorComponent: ({ error, reset }) => (
    <PageShell>
      <section className="container mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="font-display text-3xl font-bold">Something went wrong</h1>
        <p className="mt-4 text-muted-foreground">
          {error instanceof Error ? error.message : "Please try again."}
        </p>
        <button onClick={reset} className="mt-6 text-primary underline">
          Try again
        </button>
      </section>
    </PageShell>
  ),
  notFoundComponent: () => (
    <PageShell>
      <section className="container mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="font-display text-3xl font-bold">Service not found</h1>
        <p className="mt-4 text-muted-foreground">
          The service you’re looking for doesn’t exist.
        </p>
        <Link to="/services" className="mt-6 inline-block text-primary underline">
          Back to all services
        </Link>
      </section>
    </PageShell>
  ),
});

function ServiceDetailPage() {
  const { service } = Route.useLoaderData();
  const Icon = getIcon(service.icon);

  return (
    <PageShell>
      <section className="relative py-24 sm:py-32">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-primary/10 ring-1 ring-primary/20">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {service.description}
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {service.highlights.map((h: string) => (
              <div
                key={h}
                className="premium-card flex items-start gap-3 p-5 text-sm leading-relaxed"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{h}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow-sm transition-all hover:shadow-glow"
            >
              Start a project
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center rounded-full border border-border/60 px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/50"
            >
              All services
            </Link>
          </div>
        </div>
      </section>
      <CtaBlockSection blockKey="default" />
    </PageShell>
  );
}
