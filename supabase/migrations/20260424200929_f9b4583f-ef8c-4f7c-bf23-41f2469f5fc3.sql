-- Extend projects with a slug for case study deep links
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS slug text;
CREATE UNIQUE INDEX IF NOT EXISTS projects_slug_unique ON public.projects(slug) WHERE slug IS NOT NULL;

-- =========================================================
-- Blog Categories
-- =========================================================
CREATE TABLE IF NOT EXISTS public.blog_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  description text,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.blog_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read" ON public.blog_categories FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admins write" ON public.blog_categories FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER blog_categories_set_updated_at BEFORE UPDATE ON public.blog_categories
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- =========================================================
-- Posts (blog)
-- =========================================================
CREATE TABLE IF NOT EXISTS public.posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  excerpt text,
  cover_image_url text,
  content text NOT NULL DEFAULT '',
  category_slug text,
  author_name text,
  author_role text,
  author_image_url text,
  reading_minutes integer NOT NULL DEFAULT 5,
  published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  seo_title text,
  seo_description text,
  og_image_url text,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS posts_published_at_idx ON public.posts(published, published_at DESC);
CREATE INDEX IF NOT EXISTS posts_category_idx ON public.posts(category_slug);
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read published" ON public.posts FOR SELECT TO anon, authenticated USING (published = true);
CREATE POLICY "admins read all" ON public.posts FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins write" ON public.posts FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER posts_set_updated_at BEFORE UPDATE ON public.posts
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- =========================================================
-- Case Studies
-- =========================================================
CREATE TABLE IF NOT EXISTS public.case_studies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  project_id uuid REFERENCES public.projects(id) ON DELETE SET NULL,
  title text NOT NULL,
  client text,
  industry text,
  year text,
  summary text,
  hero_image_url text,
  problem text,
  solution text,
  technologies text,
  outcome text,
  metrics jsonb NOT NULL DEFAULT '[]'::jsonb,
  gallery jsonb NOT NULL DEFAULT '[]'::jsonb,
  project_url text,
  seo_title text,
  seo_description text,
  og_image_url text,
  published boolean NOT NULL DEFAULT true,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS case_studies_published_idx ON public.case_studies(published, display_order);
ALTER TABLE public.case_studies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read published" ON public.case_studies FOR SELECT TO anon, authenticated USING (published = true);
CREATE POLICY "admins read all" ON public.case_studies FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins write" ON public.case_studies FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER case_studies_set_updated_at BEFORE UPDATE ON public.case_studies
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- =========================================================
-- Reusable CTA blocks
-- =========================================================
CREATE TABLE IF NOT EXISTS public.cta_blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  eyebrow text,
  heading_1 text NOT NULL DEFAULT '',
  heading_2 text,
  description text,
  primary_label text,
  primary_href text,
  secondary_label text,
  secondary_href text,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.cta_blocks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read" ON public.cta_blocks FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admins write" ON public.cta_blocks FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER cta_blocks_set_updated_at BEFORE UPDATE ON public.cta_blocks
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();