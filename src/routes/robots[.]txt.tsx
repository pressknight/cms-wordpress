import { createFileRoute } from "@tanstack/react-router";

/**
 * robots.txt — only public marketing routes are crawlable. Admin, auth, and
 * any /api endpoints are blocked. Tracking-style query params (utm_*, fbclid,
 * gclid) are also disallowed to keep duplicate URLs out of the index.
 */
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const origin = `${url.protocol}//${url.host}`;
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

# Allow social/SEO previewers full access
User-agent: Twitterbot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: LinkedInBot
Allow: /

User-agent: Slackbot
Allow: /

# Block known noisy / aggressive crawlers
User-agent: AhrefsBot
Disallow: /

User-agent: SemrushBot
Disallow: /

User-agent: MJ12bot
Disallow: /

Sitemap: ${origin}/sitemap.xml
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
