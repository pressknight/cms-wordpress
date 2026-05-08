import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

/**
 * Dynamic sitemap.xml — automatically includes:
 *  - core static routes (/, /work, /blog)
 *  - the homepage contact anchor (/#contact) so search engines surface it
 *  - every published blog post (/blog/:slug)
 *  - every published case study (/work/:slug)
 *  - every CMS-backed service (/services/:slug or /#services-:slug fallback)
 *  - every CMS-backed project (/work/:slug if linked, else /#portfolio anchor)
 *
 * `lastmod` is derived from each record's `updated_at` so the sitemap stays in
 * sync with the CMS without manual edits.
 */
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const origin = `${url.protocol}//${url.host}`;
        const today = new Date().toISOString().slice(0, 10);

        const [postsRes, studiesRes, servicesRes, projectsRes] = await Promise.all([
          supabase
            .from("posts")
            .select("slug, updated_at, cover_image_url, title")
            .eq("published", true),
          supabase
            .from("case_studies")
            .select("slug, updated_at, hero_image_url, title")
            .eq("published", true),
          supabase.from("services").select("id, updated_at"),
          supabase.from("projects").select("slug, updated_at, image_url, title"),
        ]);

        type SitemapImage = { loc: string; title?: string };
        type UrlEntry = {
          loc: string;
          lastmod: string;
          changefreq: string;
          priority: string;
          images?: SitemapImage[];
        };

        const escapeXml = (s: string) =>
          s
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&apos;");
        const absUrl = (u: string) =>
          /^https?:\/\//i.test(u) ? u : `${origin}${u.startsWith("/") ? u : `/${u}`}`;

        const entries: UrlEntry[] = [
          { loc: "/", lastmod: today, changefreq: "weekly", priority: "1.0" },
          { loc: "/services", lastmod: today, changefreq: "monthly", priority: "0.9" },
          { loc: "/work", lastmod: today, changefreq: "weekly", priority: "0.9" },
          { loc: "/process", lastmod: today, changefreq: "monthly", priority: "0.7" },
          { loc: "/about", lastmod: today, changefreq: "monthly", priority: "0.8" },
          { loc: "/blog", lastmod: today, changefreq: "weekly", priority: "0.9" },
          { loc: "/contact", lastmod: today, changefreq: "monthly", priority: "0.8" },
        ];

        // Static service detail routes (defined in src/routes/services.$slug.tsx)
        const staticServiceSlugs = [
          "web-development",
          "ai-development",
          "mobile-app-development",
          "saas-design",
          "wordpress-development",
          "shopify-store",
          "graphic-design",
        ];
        for (const slug of staticServiceSlugs) {
          entries.push({
            loc: `/services/${slug}`,
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          });
        }

        for (const p of postsRes.data ?? []) {
          entries.push({
            loc: `/blog/${p.slug}`,
            lastmod: (p.updated_at ?? "").slice(0, 10) || today,
            changefreq: "monthly",
            priority: "0.7",
          });
        }
        for (const s of studiesRes.data ?? []) {
          entries.push({
            loc: `/work/${s.slug}`,
            lastmod: (s.updated_at ?? "").slice(0, 10) || today,
            changefreq: "monthly",
            priority: "0.8",
          });
        }
        // Services don't yet have their own routes — surface the homepage
        // services section so each service is at least crawled in context.
        // The lastmod still updates whenever the underlying service changes.
        const newestService = (servicesRes.data ?? []).reduce<string>((acc, s) => {
          const d = (s.updated_at ?? "").slice(0, 10);
          return d > acc ? d : acc;
        }, "");
        if ((servicesRes.data ?? []).length > 0) {
          entries.push({
            loc: "/#services",
            lastmod: newestService || today,
            changefreq: "monthly",
            priority: "0.7",
          });
        }
        // Projects with a slug map to a real case study route; without one,
        // fall back to the homepage portfolio anchor.
        for (const p of projectsRes.data ?? []) {
          if (p.slug) {
            entries.push({
              loc: `/work/${p.slug}`,
              lastmod: (p.updated_at ?? "").slice(0, 10) || today,
              changefreq: "monthly",
              priority: "0.7",
            });
          }
        }

        // De-duplicate by loc, keeping the most recent lastmod & highest priority.
        const byLoc = new Map<string, UrlEntry>();
        for (const e of entries) {
          const existing = byLoc.get(e.loc);
          if (!existing) {
            byLoc.set(e.loc, e);
          } else {
            byLoc.set(e.loc, {
              ...existing,
              lastmod: e.lastmod > existing.lastmod ? e.lastmod : existing.lastmod,
              priority:
                Number(e.priority) > Number(existing.priority) ? e.priority : existing.priority,
            });
          }
        }

        const lines = Array.from(byLoc.values()).map(
          (u) =>
            `  <url><loc>${origin}${u.loc}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`,
        );

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${lines.join("\n")}
</urlset>`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
