/**
 * SEO helpers — keep meta/schema generation consistent across routes.
 * Site-wide constants live here; per-page `head()` calls combine them with
 * route-specific data. The root route already provides global Organization
 * JSON-LD and default OG image; per-route head() additions override on title,
 * description, og:title, og:description, og:image, twitter:image, and canonical.
 */

export const SITE = {
  name: "Ai PressKnight",
  /** Public production origin used to build canonical URLs and JSON-LD. */
  origin: "https://cms-wordpress.lovable.app",
  defaultImage:
    "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/9aec00e9-36af-49c6-9ceb-29a3610f7b7d",
  twitter: "@aipressknight",
  email: "aipress.knight.jvai@gmail.com",
  phone: "+8801401075517",
  linkedin: "https://www.linkedin.com/in/orkidbiswas/",
  address: {
    locality: "Dhaka",
    region: "Dhaka",
    country: "BD",
  },
} as const;

export function abs(path: string): string {
  if (!path) return SITE.origin;
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE.origin}${path.startsWith("/") ? path : `/${path}`}`;
}

export interface PageMeta {
  title: string;
  description: string;
  path: string; // route path (e.g. "/blog")
  image?: string; // OG/Twitter image URL (absolute or relative)
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authorName?: string;
  /** Comma-separated keywords for the page (used by some search engines + AI crawlers). */
  keywords?: string;
  /**
   * When true, omit the <link rel="canonical"> tag. Use this on parent
   * layout routes (e.g. `/blog`, `/work`) whose `head()` is merged into
   * detail children — emitting a canonical there causes duplicate
   * <link rel="canonical"> tags in the rendered HTML and Google picks
   * the first one, which de-canonicalizes every detail page back to the
   * listing. The leaf detail route is the only one that should set it.
   */
  noCanonical?: boolean;
}

/**
 * Builds the meta tag array for a route's `head()`.
 * Always emits canonical, robots, og + twitter pairs. Falls back to the site
 * default OG image when none is supplied so every page has a share preview.
 */
export function buildMeta(p: PageMeta) {
  const url = abs(p.path);
  const image = p.image ? abs(p.image) : SITE.defaultImage;
  const description = (p.description ?? "").trim();
  return {
    meta: [
      { title: p.title },
      { name: "description", content: description },
      ...(p.keywords ? [{ name: "keywords", content: p.keywords }] : []),
      {
        name: "robots",
        content:
          "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
      },
      { name: "googlebot", content: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" },
      { name: "bingbot", content: "index,follow" },
      { httpEquiv: "content-language", content: "en" },
      // Reinforce site_name + locale on every page so social platforms always
      // attribute the share to the same brand regardless of which environment
      // (preview / production / custom domain) renders the page. The root route
      // also sets og:site_name; TanStack dedupes by property so the latest wins.
      { property: "og:site_name", content: SITE.name },
      { property: "og:locale", content: "en_US" },
      { property: "og:title", content: p.title },
      { property: "og:description", content: description },
      { property: "og:type", content: p.type ?? "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:secure_url", content: image },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1344" },
      { property: "og:image:height", content: "768" },
      { property: "og:image:alt", content: p.title },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: SITE.twitter },
      { name: "twitter:creator", content: SITE.twitter },
      { name: "twitter:title", content: p.title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: p.title },
      ...(p.publishedTime
        ? [{ property: "article:published_time", content: p.publishedTime }]
        : []),
      ...(p.modifiedTime
        ? [{ property: "article:modified_time", content: p.modifiedTime }]
        : []),
      ...(p.authorName
        ? [{ property: "article:author", content: p.authorName }]
        : []),
    ],
    links: [
      ...(p.noCanonical ? [] : [{ rel: "canonical", href: url }]),
      // Self-referencing hreflang for international SEO. The site is currently
      // English-only; x-default + en signals to Google that this URL serves a
      // global English audience and prevents geo-mismatched ranking penalties.
      ...(p.noCanonical
        ? []
        : [
            { rel: "alternate", hrefLang: "en", href: url },
            { rel: "alternate", hrefLang: "x-default", href: url },
          ]),
      // Surface the sitemap on every page so crawlers can discover it from
      // any entry URL, not just /robots.txt.
      { rel: "sitemap", type: "application/xml", href: `${SITE.origin}/sitemap.xml` },
    ],
  };
}

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  // Anchor the BreadcrumbList to the deepest path so each page emits a
  // unique @id — prevents Google from collapsing duplicate breadcrumb nodes
  // across the site into a single entity.
  const last = items[items.length - 1];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${abs(last?.path ?? "/")}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * FAQPage JSON-LD with a stable @id per page so Google can attribute the
 * FAQ to the right URL when multiple pages emit FAQ blocks.
 */
export function faqJsonLd(path: string, items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${abs(path)}#faq`,
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: i.answer },
    })),
  };
}

/**
 * Strips keys whose value is `undefined` so we never emit `"foo": undefined`
 * (invalid JSON) or `"foo": null` where Google expects the key to be omitted.
 */
function clean<T extends Record<string, unknown>>(obj: T): T {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    out[k] = v;
  }
  return out as T;
}

export function articleJsonLd(p: {
  title: string;
  description: string;
  path: string;
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  authorName?: string | null;
}) {
  const image = p.image ? abs(p.image) : SITE.defaultImage;
  return clean({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${abs(p.path)}#article`,
    url: abs(p.path),
    headline: p.title,
    description: p.description,
    image: [image],
    mainEntityOfPage: { "@type": "WebPage", "@id": `${abs(p.path)}#webpage` },
    datePublished: p.publishedTime,
    dateModified: p.modifiedTime ?? p.publishedTime,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE.origin}/#website` },
    author: p.authorName
      ? { "@type": "Person", name: p.authorName }
      : { "@id": `${SITE.origin}/#organization` },
    publisher: { "@id": `${SITE.origin}/#organization` },
  });
}

/**
 * Schema.org CreativeWork for case-study pages. Strips empty fields so the
 * emitted JSON-LD validates cleanly in Google's Rich Results test.
 */
export function creativeWorkJsonLd(p: {
  title: string;
  description: string;
  path: string;
  image?: string;
  client?: string | null;
  technologies?: string | null;
  datePublished?: string;
  dateModified?: string;
}) {
  const image = p.image ? abs(p.image) : SITE.defaultImage;
  return clean({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${abs(p.path)}#creativework`,
    name: p.title,
    headline: p.title,
    description: p.description,
    url: abs(p.path),
    image: [image],
    inLanguage: "en",
    isPartOf: { "@id": `${SITE.origin}/#website` },
    author: { "@id": `${SITE.origin}/#organization` },
    publisher: { "@id": `${SITE.origin}/#organization` },
    about: p.client ?? undefined,
    keywords: p.technologies ?? undefined,
    datePublished: p.datePublished,
    dateModified: p.dateModified ?? p.datePublished,
  });
}

/**
 * Schema.org Service node with a stable per-page @id, linked to the
 * Organization graph node so search engines treat them as the same entity.
 */
export function serviceJsonLd(p: {
  title: string;
  description: string;
  path: string;
  highlights?: string[];
}) {
  return clean({
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${abs(p.path)}#service`,
    name: p.title,
    serviceType: p.title,
    description: p.description,
    url: abs(p.path),
    provider: { "@id": `${SITE.origin}/#organization` },
    areaServed: { "@type": "Place", name: "Worldwide" },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: abs(p.path),
    },
    hasOfferCatalog: p.highlights?.length
      ? {
          "@type": "OfferCatalog",
          name: `${p.title} deliverables`,
          itemListElement: p.highlights.map((h, i) => ({
            "@type": "Offer",
            position: i + 1,
            itemOffered: { "@type": "Service", name: h },
          })),
        }
      : undefined,
  });
}
