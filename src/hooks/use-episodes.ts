import { useContext, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PrerenderContext } from "@/context/PrerenderContext";

export interface DbEpisode {
  id: string;
  division_slug: string;
  guid: string;
  title: string;
  excerpt: string | null;
  publish_date: string | null;
  duration: string | null;
  audio_url: string | null;
  link_url: string | null;
  thumbnail: string | null;
}

// "civils-plumbing" is a virtual combined slug
const CIVILS_PLUMBING_SLUGS = ["civils", "plumbing"];

export function useEpisodes(divisionSlug?: string, limit?: number) {
  const snapshot = useContext(PrerenderContext);
  const [episodes, setEpisodes] = useState<DbEpisode[]>(() => {
    if (!snapshot) return [];
    const filtered = snapshot.episodes.filter((episode) => !divisionSlug ||
      (divisionSlug === "civils-plumbing" ? CIVILS_PLUMBING_SLUGS.includes(episode.division_slug) : episode.division_slug === divisionSlug));
    return limit ? filtered.slice(0, limit) : filtered;
  });
  const [loading, setLoading] = useState(!snapshot);

  useEffect(() => {
    const fetchEpisodes = async () => {
      setLoading(true);
      let query = supabase
        .from("episodes")
        .select("*")
        .order("publish_date", { ascending: false });

      if (divisionSlug === "civils-plumbing") {
        query = query.in("division_slug", CIVILS_PLUMBING_SLUGS);
      } else if (divisionSlug) {
        query = query.eq("division_slug", divisionSlug);
      }
      if (limit) query = query.limit(limit);

      const { data } = await query;
      setEpisodes(data ?? []);
      setLoading(false);
    };
    fetchEpisodes();
  }, [divisionSlug, limit]);

  return { episodes, loading, refetch: () => {} };
}
