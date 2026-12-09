# Blog automation roadmap

- [ ] Add durable blog automation schema, seeded categories, grants, RLS, and admin-safe policies.
- [ ] Implement server-only Gemini free-tier generation, validation, persistent logs, retries, and secure scheduler callbacks.
- [ ] Configure hosted schedules for 9:00 AM / 9:00 PM Asia/Dhaka and failure-only 30-minute retries.
- [ ] Add category pages and article metadata/schema/sitemap support without changing existing public design.
- [ ] Add isolated `/admin/blog` metrics, article editing, automation controls, activity filters, and CSV export.
- [ ] Request the Gemini API key securely, then verify live model access and end-to-end publishing.
- [ ] Run focused rule tests, preview checks, and existing-site preservation checks; commit the completed changes.
