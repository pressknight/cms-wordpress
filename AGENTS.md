# Project architecture rules

- Keep the existing TanStack Start and Lovable Cloud architecture; public blog routes remain crawlable while the isolated blog dashboard uses the existing admin role system, because the portfolio and its current admin UI must remain intact.
- Run background publishing through authenticated hosted callbacks under `src/routes/api/public/`; verify the scheduler credential before privileged operations, because this endpoint bypasses site authentication when published.
- Keep Gemini credentials and all provider calls server-only; restrict the model to explicitly verified free-tier Gemini models and never add a paid fallback, because the publishing budget is strictly free-tier only.
- Reuse `public.posts` for articles and store automation jobs, topic history, settings, and activity in separate RLS-protected tables, because those concepts have distinct lifecycles and access rules.
- Persist job leases, stages, retries, and logs in the database; schedule retry work only while a retry is pending, because workers are stateless and idle polling creates unnecessary cost.
