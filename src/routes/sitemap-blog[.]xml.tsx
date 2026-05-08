import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { absUrl, renderUrlset, sitemapHeaders, today, type UrlEntry } from "@/lib/sitemap-utils";

export const Route = createFileRoute("/sitemap-blog.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const origin = `${url.protocol}//${url.host}`;
        const t = today();
        const { data } = await supabase
          .from("posts")
          .select("slug, updated_at, cover_image_url, title")
          .eq("published", true);

        const entries: UrlEntry[] = (data ?? []).map((p) => ({
          loc: `/blog/${p.slug}`,
          lastmod: (p.updated_at ?? "").slice(0, 10) || t,
          changefreq: "monthly",
          priority: "0.7",
          images: p.cover_image_url
            ? [{ loc: absUrl(origin, p.cover_image_url), title: p.title ?? undefined }]
            : undefined,
        }));

        return new Response(renderUrlset(origin, entries), { headers: sitemapHeaders });
      },
    },
  },
});
