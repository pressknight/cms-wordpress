import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type SettingsKey = "hero" | "cta" | "footer" | "analytics";

export function useSetting<T = Record<string, string>>(key: SettingsKey) {
  return useQuery({
    queryKey: ["site_settings", key],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", key)
        .maybeSingle();
      if (error) throw error;
      return (data?.value ?? {}) as T;
    },
    staleTime: 60_000,
  });
}

export function useCollection<T = unknown>(table: string) {
  return useQuery({
    queryKey: ["collection", table],
    queryFn: async () => {
      const { data, error } = await supabase
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .from(table as any)
        .select("*")
        .order("display_order", { ascending: true });
      if (error) throw error;
      return (data ?? []) as T[];
    },
    staleTime: 60_000,
  });
}

// ---------- Blog ----------
export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  cover_image_url: string | null;
  content: string;
  category_slug: string | null;
  author_name: string | null;
  author_role: string | null;
  author_image_url: string | null;
  reading_minutes: number;
  published: boolean;
  published_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  og_image_url: string | null;
  created_at: string;
}

export interface BlogCategory {
  id: string;
  slug: string;
  name: string;
  description: string | null;
}

export function usePosts() {
  return useQuery({
    queryKey: ["posts", "published"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("published", true)
        .order("published_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Post[];
    },
    staleTime: 60_000,
  });
}

export function usePost(slug: string) {
  return useQuery({
    queryKey: ["post", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();
      if (error) throw error;
      return data as Post | null;
    },
    staleTime: 60_000,
  });
}

export function useBlogCategories() {
  return useQuery({
    queryKey: ["blog_categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_categories")
        .select("*")
        .order("display_order", { ascending: true });
      if (error) throw error;
      return (data ?? []) as BlogCategory[];
    },
    staleTime: 60_000,
  });
}

// ---------- Case Studies ----------
export interface CaseStudy {
  id: string;
  slug: string;
  project_id: string | null;
  title: string;
  client: string | null;
  industry: string | null;
  year: string | null;
  summary: string | null;
  hero_image_url: string | null;
  problem: string | null;
  solution: string | null;
  technologies: string | null;
  outcome: string | null;
  metrics: Array<{ label: string; value: string }>;
  gallery: string[];
  project_url: string | null;
  seo_title: string | null;
  seo_description: string | null;
  og_image_url: string | null;
  published: boolean;
  display_order: number;
}

export function useCaseStudies() {
  return useQuery({
    queryKey: ["case_studies"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("case_studies")
        .select("*")
        .eq("published", true)
        .order("display_order", { ascending: true });
      if (error) throw error;
      return (data ?? []) as unknown as CaseStudy[];
    },
    staleTime: 60_000,
  });
}

export function useCaseStudy(slug: string) {
  return useQuery({
    queryKey: ["case_study", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("case_studies")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();
      if (error) throw error;
      return data as unknown as CaseStudy | null;
    },
    staleTime: 60_000,
  });
}

// ---------- Reusable CTA blocks ----------
export interface CtaBlock {
  id: string;
  key: string;
  eyebrow: string | null;
  heading_1: string;
  heading_2: string | null;
  description: string | null;
  primary_label: string | null;
  primary_href: string | null;
  secondary_label: string | null;
  secondary_href: string | null;
}

export function useCtaBlock(key: string) {
  return useQuery({
    queryKey: ["cta_block", key],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("cta_blocks")
        .select("*")
        .eq("key", key)
        .maybeSingle();
      if (error) throw error;
      return data as CtaBlock | null;
    },
    staleTime: 60_000,
  });
}
