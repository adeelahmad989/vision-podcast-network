import { useState, useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { DbEpisode } from "@/hooks/use-episodes";

export function useEpisodeSearch(query: string, limit = 10) {
  const [results, setResults] = useState<DbEpisode[]>([]);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!query.trim() || query.trim().length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    debounceRef.current = setTimeout(async () => {
      const { data } = await supabase
        .from("episodes")
        .select("*")
        .ilike("title", `%${query.trim()}%`)
        .order("publish_date", { ascending: false })
        .limit(limit);
      setResults(data ?? []);
      setLoading(false);
    }, 300);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [query, limit]);

  return { results, loading };
}
