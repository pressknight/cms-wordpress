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
}

/**
 * Builds the meta tag array for a route's `head()`.
 * Always emits canonical, robots, og + twitter pairs.
 */
export function buildMeta(p: PageMeta) {
  const url = abs(p.path);
  const image = p.image ? abs(p.image) : SITE.defaultImage;
  return {
    meta: [
      { title: p.title },
      { name: "description", content: p.description },
      { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" },
      { property: "og:title", content: p.title },
      { property: "og:description", content: p.description },
      { property: "og:type", content: p.type ?? "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: p.title },
      { name: "twitter:description", content: p.description },
      { name: "twitter:image", content: image },
      ...(p.publishedTime ? [{ property: "article:published_time", content: p.publishedTime }] : []),
      ...(p.modifiedTime ? [{ property: "article:modified_time", content: p.modifiedTime }] : []),
      ...(p.authorName ? [{ property: "article:author", content: p.authorName }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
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
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    image: [image],
    mainEntityOfPage: { "@type": "WebPage", "@id": abs(p.path) },
    datePublished: p.publishedTime ?? undefined,
    dateModified: p.modifiedTime ?? p.publishedTime ?? undefined,
    author: p.authorName ? { "@type": "Person", name: p.authorName } : { "@type": "Organization", name: SITE.name },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: { "@type": "ImageObject", url: SITE.defaultImage },
    },
  };
}
