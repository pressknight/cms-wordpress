import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type SettingsKey = "hero" | "cta" | "footer";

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
