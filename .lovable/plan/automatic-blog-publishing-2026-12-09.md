# Automatic Blog Publishing

## Outcome
Add the approved publishing system to the existing Ai PressKnight site. Keep the portfolio pages, current blog styling, and existing admin interface intact; add only the blog-specific pieces and the minimum shared integrations.

## Build
- Extend the existing `posts` and `blog_categories` content model rather than replacing it. Add the nine requested editorial categories plus AI metadata, source references, and a publication state. Add durable topic, automation-settings, job, and activity-log records with uniqueness, indexes, role-based access, and auditable state transitions.
- Keep the current `/blog` and `/blog/$slug` experience. Add category pages and a minimal Journal navigation entry only if needed. Add server-rendered page metadata, BlogPosting/Person/BreadcrumbList structured data, contextual internal links, and published-only sitemap discovery; do not generate article images or use Google's Indexing API.
- Add an isolated `/admin/blog` dashboard using the existing sign-in, admin role, design tokens, and controls. Include real job/article metrics, drafts and published article editing, automation settings, manual job trigger, persistent activity history, filtering, and CSV export.
- Run publishing outside the browser using the hosted scheduler. Schedule the two daily slots for 9:00 AM and 9:00 PM Asia/Dhaka. Persist job IDs, stages, retries, failures, drafts, and logs; retry only failed stages, at 30-minute intervals, at most three retries, with single-flight and duplicate-publication protection. Arm retry execution only while retries are pending.
- Call the official Gemini Developer API directly with a server-only `GOOGLE_API_KEY`, using the currently documented free-tier model `gemini-3.8-flash`. No model/provider fallback, paid search grounding, or image generation. If the free quota is exhausted, record the failure and defer; do not switch tiers or providers. The key must come from a Google AI Studio project with billing disabled to prevent charges outside the free quota.

## Technical approach
- Preserve TanStack Start and Lovable Cloud. Use an authenticated, admin-checked path for dashboard actions and a separately verified scheduled callback for background work. Keep privileged database access inside the verified server handler; use row-level policies for browser dashboard data.
- Apply schema changes through one additive Lovable Database migration with explicit table grants, row-level policies, and category seeds.
- Verify the blog UI and SEO paths, scheduling and retry rules, durable logging and permissions; run relevant tests and check the existing site still renders.

## Setup dependency
The Gemini key will be requested through the secure form after the server and scheduler setup is in place. Until then, the dashboard and scheduler can be built, but live generation cannot be verified or enabled.
