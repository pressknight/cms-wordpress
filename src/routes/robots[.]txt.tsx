import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/lib/seo";

/**
 * robots.txt — only public marketing routes are crawlable. Admin, auth, and
 * any /api endpoints are blocked. Tracking-style query params (utm_*, fbclid,
 * gclid) are also disallowed to keep duplicate URLs out of the index.
 */
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async () => {
        const origin = SITE.origin;
        const host = new URL(origin).host;
        const body = `# Robots policy — Ai PressKnight
User-agent: *
Allow: /
Disallow: /admin
Disallow: /admin/
Disallow: /auth
Disallow: /auth/
Disallow: /api/
Disallow: /*?*utm_
Disallow: /*?*fbclid=
Disallow: /*?*gclid=
Disallow: /*?*ref=
Disallow: /*?*mc_cid=
Disallow: /*?*mc_eid=

# Allow image crawlers full access for image search visibility
User-agent: Googlebot-Image
Allow: /
Disallow: /admin/
Disallow: /auth/

User-agent: Bingbot-Image
Allow: /
Disallow: /admin/
Disallow: /auth/

# Allow social/SEO previewers full access
User-agent: Twitterbot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: LinkedInBot
Allow: /

User-agent: Slackbot
Allow: /

# Allow AI search engines so the brand surfaces in answer engines
User-agent: GPTBot
Allow: /
Disallow: /admin/
Disallow: /auth/

User-agent: PerplexityBot
Allow: /
Disallow: /admin/
Disallow: /auth/

User-agent: Google-Extended
Allow: /
Disallow: /admin/
Disallow: /auth/

# Block known noisy / aggressive crawlers
User-agent: AhrefsBot
Disallow: /

User-agent: SemrushBot
Disallow: /

User-agent: MJ12bot
Disallow: /

User-agent: DotBot
Disallow: /

User-agent: PetalBot
Disallow: /

# Primary entry point — sitemap index references all child feeds
Sitemap: ${origin}/sitemap.xml
# Direct references to each split sitemap so crawlers that don't expand the
# index (or that prefer flat lists) still discover every feed.
Sitemap: ${origin}/sitemap-pages.xml
Sitemap: ${origin}/sitemap-blog.xml
Sitemap: ${origin}/sitemap-work.xml
Sitemap: ${origin}/sitemap-services.xml
Host: ${url.host}
`;
        return new Response(body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            // Short cache (1h) so policy edits — adding/removing Disallow rules,
            // changing the Sitemap URL — reach crawlers quickly. The 24h
            // previous value caused stale robots policy after CMS edits.
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
