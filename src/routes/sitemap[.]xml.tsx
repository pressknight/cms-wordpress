import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const origin = `${url.protocol}//${url.host}`;
        const today = new Date().toISOString().slice(0, 10);

        const [postsRes, studiesRes] = await Promise.all([
          supabase
            .from("posts")
            .select("slug, updated_at")
            .eq("published", true),
          supabase
            .from("case_studies")
            .select("slug, updated_at")
            .eq("published", true),
        ]);

        const staticUrls = [
          { loc: "/", priority: "1.0", changefreq: "weekly" },
          { loc: "/work", priority: "0.9", changefreq: "weekly" },
          { loc: "/blog", priority: "0.9", changefreq: "weekly" },
        ];

        const lines: string[] = [];
        for (const u of staticUrls) {
          lines.push(
            `  <url><loc>${origin}${u.loc}</loc><lastmod>${today}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`,
          );
        }
        for (const p of postsRes.data ?? []) {
          const lastmod = (p.updated_at ?? "").slice(0, 10) || today;
          lines.push(
            `  <url><loc>${origin}/blog/${p.slug}</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>`,
          );
        }
        for (const s of studiesRes.data ?? []) {
          const lastmod = (s.updated_at ?? "").slice(0, 10) || today;
          lines.push(
            `  <url><loc>${origin}/work/${s.slug}</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`,
          );
        }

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
