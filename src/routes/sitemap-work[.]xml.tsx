import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import {
  absUrl,
  renderUrlset,
  sitemapHeaders,
  today,
  type UrlEntry,
  type SitemapImage,
} from "@/lib/sitemap-utils";

export const Route = createFileRoute("/sitemap-work.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const origin = `${url.protocol}//${url.host}`;
        const t = today();

        const [studiesRes, projectsRes] = await Promise.all([
          supabase
            .from("case_studies")
            .select("slug, updated_at, hero_image_url, title")
            .eq("published", true),
          supabase.from("projects").select("slug, updated_at, image_url, title"),
        ]);

        const byLoc = new Map<string, UrlEntry>();
        const upsert = (e: UrlEntry) => {
          const existing = byLoc.get(e.loc);
          if (!existing) {
            byLoc.set(e.loc, e);
            return;
          }
          const mergedImages: SitemapImage[] = [
            ...(existing.images ?? []),
            ...(e.images ?? []),
          ];
          byLoc.set(e.loc, {
            ...existing,
            lastmod: e.lastmod > existing.lastmod ? e.lastmod : existing.lastmod,
            images: mergedImages.length ? mergedImages : undefined,
          });
        };

        for (const s of studiesRes.data ?? []) {
          upsert({
            loc: `/work/${s.slug}`,
            lastmod: (s.updated_at ?? "").slice(0, 10) || t,
            changefreq: "monthly",
            priority: "0.8",
            images: s.hero_image_url
              ? [{ loc: absUrl(origin, s.hero_image_url), title: s.title ?? undefined }]
              : undefined,
          });
        }
        for (const p of projectsRes.data ?? []) {
          if (!p.slug) continue;
          upsert({
            loc: `/work/${p.slug}`,
            lastmod: (p.updated_at ?? "").slice(0, 10) || t,
            changefreq: "monthly",
            priority: "0.7",
            images: p.image_url
              ? [{ loc: absUrl(origin, p.image_url), title: p.title ?? undefined }]
              : undefined,
          });
        }

        return new Response(renderUrlset(origin, Array.from(byLoc.values())), {
          headers: sitemapHeaders,
        });
      },
    },
  },
});
