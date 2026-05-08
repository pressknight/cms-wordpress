import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

/**
 * Sitemap INDEX — references one urlset per content type so each feed stays
 * small, cacheable, and easy for crawlers to re-fetch when its lastmod changes.
 *
 * Children:
 *  - /sitemap-pages.xml      (static marketing routes + static service slugs)
 *  - /sitemap-blog.xml       (published blog posts, with image entries)
 *  - /sitemap-work.xml       (published case studies + projects, with image entries)
 *  - /sitemap-services.xml   (CMS services — references homepage anchor)
 *
 * Each child sitemap derives its own lastmod from the most recent CMS row, so
 * Google only re-fetches the feeds whose data actually changed.
 */
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const origin = `${url.protocol}//${url.host}`;
        const today = new Date().toISOString().slice(0, 10);

        const [postsRes, studiesRes, servicesRes, projectsRes] = await Promise.all([
          supabase.from("posts").select("updated_at").eq("published", true),
          supabase.from("case_studies").select("updated_at").eq("published", true),
          supabase.from("services").select("updated_at"),
          supabase.from("projects").select("updated_at"),
        ]);

        const newest = (rows: Array<{ updated_at: string | null }> | null) =>
          (rows ?? []).reduce<string>((acc, r) => {
            const d = (r.updated_at ?? "").slice(0, 10);
            return d > acc ? d : acc;
          }, "") || today;

        const sitemaps = [
          { loc: "/sitemap-pages.xml", lastmod: today },
          { loc: "/sitemap-blog.xml", lastmod: newest(postsRes.data) },
          {
            loc: "/sitemap-work.xml",
            lastmod:
              newest(studiesRes.data) > newest(projectsRes.data)
                ? newest(studiesRes.data)
                : newest(projectsRes.data),
          },
          { loc: "/sitemap-services.xml", lastmod: newest(servicesRes.data) },
        ];

        const lines = sitemaps.map(
          (s) => `  <sitemap><loc>${origin}${s.loc}</loc><lastmod>${s.lastmod}</lastmod></sitemap>`,
        );

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${lines.join("\n")}
</sitemapindex>`;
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
