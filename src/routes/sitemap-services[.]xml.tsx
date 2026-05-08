import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { renderUrlset, sitemapHeaders, today, type UrlEntry } from "@/lib/sitemap-utils";

/**
 * CMS-managed services don't have their own routes yet — they render inside
 * the homepage `#services` section. We surface a single anchor URL with a
 * lastmod that tracks the most-recently-edited service so Google re-crawls
 * the homepage whenever a service is updated.
 */
export const Route = createFileRoute("/sitemap-services.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const origin = `${url.protocol}//${url.host}`;
        const t = today();
        const { data } = await supabase.from("services").select("updated_at");
        const lastmod = (data ?? []).reduce<string>((acc, r) => {
          const d = (r.updated_at ?? "").slice(0, 10);
          return d > acc ? d : acc;
        }, "") || t;

        const entries: UrlEntry[] = (data ?? []).length
          ? [{ loc: "/#services", lastmod, changefreq: "monthly", priority: "0.7" }]
          : [];

        return new Response(renderUrlset(origin, entries), { headers: sitemapHeaders });
      },
    },
  },
});
