ALTER TABLE public.posts
  ADD COLUMN IF NOT EXISTS primary_keyword text,
  ADD COLUMN IF NOT EXISTS secondary_keywords text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS search_intent text,
  ADD COLUMN IF NOT EXISTS canonical_url text,
  ADD COLUMN IF NOT EXISTS source_references jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS ai_generated boolean NOT NULL DEFAULT false;

CREATE TABLE public.blog_topics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  topic text NOT NULL,
  topic_key text NOT NULL UNIQUE,
  category_slug text NOT NULL REFERENCES public.blog_categories(slug) ON DELETE RESTRICT,
  search_intent text NOT NULL,
  research_status text NOT NULL DEFAULT 'selected' CHECK (research_status IN ('selected', 'published', 'rejected')),
  research_notes text,
  source_references jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(source_references) = 'array'),
  article_id uuid REFERENCES public.posts(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.blog_topics TO authenticated;
GRANT ALL ON public.blog_topics TO service_role;
ALTER TABLE public.blog_topics ENABLE ROW LEVEL SECURITY;
CREATE POLICY blog_topics_admin_all ON public.blog_topics
  FOR ALL TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE INDEX blog_topics_category_created_idx ON public.blog_topics(category_slug, created_at DESC);
CREATE INDEX blog_topics_article_idx ON public.blog_topics(article_id);
CREATE TRIGGER blog_topics_set_updated_at BEFORE UPDATE ON public.blog_topics
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.blog_automation_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  idempotency_key text NOT NULL UNIQUE,
  job_type text NOT NULL CHECK (job_type IN ('scheduled', 'manual')),
  scheduled_slot text NOT NULL CHECK (scheduled_slot IN ('morning', 'evening', 'manual')),
  scheduled_for timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'processing', 'retry_wait', 'completed', 'failed', 'cancelled')),
  current_stage text NOT NULL DEFAULT 'queued',
  attempt_number smallint NOT NULL DEFAULT 0 CHECK (attempt_number BETWEEN 0 AND 4),
  retry_count smallint NOT NULL DEFAULT 0 CHECK (retry_count BETWEEN 0 AND 3),
  next_retry_at timestamptz,
  topic_id uuid REFERENCES public.blog_topics(id) ON DELETE SET NULL,
  article_id uuid REFERENCES public.posts(id) ON DELETE SET NULL,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(payload) = 'object'),
  last_error text,
  failure_history jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(failure_history) = 'array'),
  lock_expires_at timestamptz,
  started_at timestamptz,
  finished_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.blog_automation_jobs TO authenticated;
GRANT ALL ON public.blog_automation_jobs TO service_role;
ALTER TABLE public.blog_automation_jobs ENABLE ROW LEVEL SECURITY;
CREATE POLICY blog_automation_jobs_admin_all ON public.blog_automation_jobs
  FOR ALL TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE INDEX blog_jobs_status_created_idx ON public.blog_automation_jobs(status, created_at DESC);
CREATE INDEX blog_jobs_due_retry_idx ON public.blog_automation_jobs(next_retry_at) WHERE status = 'retry_wait';
CREATE INDEX blog_jobs_article_idx ON public.blog_automation_jobs(article_id);
CREATE TRIGGER blog_automation_jobs_set_updated_at BEFORE UPDATE ON public.blog_automation_jobs
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.blog_activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid REFERENCES public.blog_automation_jobs(id) ON DELETE SET NULL,
  article_id uuid REFERENCES public.posts(id) ON DELETE SET NULL,
  event_type text NOT NULL,
  stage text,
  status text NOT NULL DEFAULT 'info',
  occurred_at timestamptz NOT NULL DEFAULT now(),
  duration_ms bigint,
  retry_number smallint NOT NULL DEFAULT 0 CHECK (retry_number BETWEEN 0 AND 3),
  ai_provider text,
  ai_model text,
  api_status integer,
  input_tokens integer,
  output_tokens integer,
  error_message text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.blog_activity_logs TO authenticated;
GRANT ALL ON public.blog_activity_logs TO service_role;
ALTER TABLE public.blog_activity_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY blog_activity_logs_admin_read ON public.blog_activity_logs
  FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE INDEX blog_logs_occurred_idx ON public.blog_activity_logs(occurred_at DESC);
CREATE INDEX blog_logs_job_idx ON public.blog_activity_logs(job_id, occurred_at DESC);
CREATE INDEX blog_logs_article_idx ON public.blog_activity_logs(article_id, occurred_at DESC);

CREATE TABLE public.blog_automation_settings (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  automation_enabled boolean NOT NULL DEFAULT false,
  paused boolean NOT NULL DEFAULT false,
  pause_reason text,
  first_publish_time time NOT NULL DEFAULT '09:00',
  second_publish_time time NOT NULL DEFAULT '21:00',
  timezone text NOT NULL DEFAULT 'Asia/Dhaka',
  retry_interval_minutes integer NOT NULL DEFAULT 30 CHECK (retry_interval_minutes BETWEEN 1 AND 1440),
  max_retries smallint NOT NULL DEFAULT 3 CHECK (max_retries BETWEEN 0 AND 3),
  gemini_model text NOT NULL DEFAULT 'gemini-3.8-flash',
  last_success_at timestamptz,
  last_failure_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT blog_publish_slots_12h CHECK (abs(extract(epoch FROM (second_publish_time - first_publish_time))) = 43200)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.blog_automation_settings TO authenticated;
GRANT ALL ON public.blog_automation_settings TO service_role;
ALTER TABLE public.blog_automation_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY blog_automation_settings_admin_all ON public.blog_automation_settings
  FOR ALL TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE TRIGGER blog_automation_settings_set_updated_at BEFORE UPDATE ON public.blog_automation_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
INSERT INTO public.blog_automation_settings (id, automation_enabled, paused, first_publish_time, second_publish_time, timezone, retry_interval_minutes, max_retries, gemini_model)
VALUES (1, false, false, '09:00', '21:00', 'Asia/Dhaka', 30, 3, 'gemini-3.8-flash')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.blog_categories (slug, name, description, display_order) VALUES
  ('web-development-wordpress', 'Web Development & WordPress', 'WordPress, Elementor, WooCommerce, custom themes and plugins, PHP, JavaScript, APIs, security, performance, responsive design, and web architecture.', 10),
  ('seo-geo-digital-marketing', 'SEO, GEO & Digital Marketing', 'Technical and on-page SEO, Search Console, indexing, crawling, Core Web Vitals, schema, GEO, keyword research, content marketing, and organic growth.', 11),
  ('ai-future-technology', 'AI & Future Technology', 'Artificial intelligence, LLMs, AI agents, multimodal and generative AI, robotics, AI research, and emerging technology.', 12),
  ('ai-automation-productivity', 'AI Automation & Productivity', 'AI workflows, agents, API integrations, business and workflow automation, no-code tools, and productivity systems.', 13),
  ('business-freelancing', 'Business Development & Freelancing', 'Client acquisition, lead generation, freelancing, entrepreneurship, personal branding, business growth, sales, negotiation, pricing, and networking.', 14),
  ('soft-skills-professional-growth', 'Soft Skills & Professional Growth', 'Communication, leadership, teamwork, critical thinking, problem-solving, time management, decision-making, emotional intelligence, and adaptability.', 15),
  ('technical-career-development', 'Technical Skills & Career Development', 'Programming, software engineering, Git, databases, system design, cybersecurity, cloud computing, debugging, APIs, and technical careers.', 16),
  ('study-learning-focus', 'Study, Learning & Focus', 'Study techniques, deep work, concentration, active recall, spaced repetition, memory, productivity, self-learning, and procrastination.', 17),
  ('tech-gadgets-digital-tools', 'Tech Gadgets & Digital Tools', 'Laptops, computers, monitors, phones, developer accessories, productivity gadgets, software tools, hardware comparisons, and consumer technology.', 18)
ON CONFLICT (slug) DO NOTHING;