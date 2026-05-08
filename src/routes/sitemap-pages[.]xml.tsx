import { createFileRoute } from "@tanstack/react-router";
import { renderUrlset, sitemapHeaders, today, type UrlEntry } from "@/lib/sitemap-utils";

const STATIC_SERVICE_SLUGS = [
  "web-development",
  "ai-development",
  "mobile-app-development",
  "saas-design",
  "wordpress-development",
  "shopify-store",
  "graphic-design",
];

export const Route = createFileRoute("/sitemap-pages.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const origin = `${url.protocol}//${url.host}`;
        const t = today();
        const entries: UrlEntry[] = [
          { loc: "/", lastmod: t, changefreq: "weekly", priority: "1.0" },
          { loc: "/services", lastmod: t, changefreq: "monthly", priority: "0.9" },
          { loc: "/work", lastmod: t, changefreq: "weekly", priority: "0.9" },
          { loc: "/process", lastmod: t, changefreq: "monthly", priority: "0.7" },
          { loc: "/about", lastmod: t, changefreq: "monthly", priority: "0.8" },
          { loc: "/blog", lastmod: t, changefreq: "weekly", priority: "0.9" },
          { loc: "/contact", lastmod: t, changefreq: "monthly", priority: "0.8" },
          ...STATIC_SERVICE_SLUGS.map<UrlEntry>((slug) => ({
            loc: `/services/${slug}`,
            lastmod: t,
            changefreq: "monthly",
            priority: "0.8",
          })),
        ];
        return new Response(renderUrlset(origin, entries), { headers: sitemapHeaders });
      },
    },
  },
});
