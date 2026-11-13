import { createContext } from "react";
import type { DbEpisode } from "@/hooks/use-episodes";

export interface PublicFeed {
  slug: string;
  rss_url: string | null;
  spotify_url: string | null;
  apple_url: string | null;
  youtube_url: string | null;
}

// Only public episode/feed data belongs here; never auth sessions or subscriber records.
export const PrerenderContext = createContext<{
  episodes: DbEpisode[];
  feeds: PublicFeed[];
} | null>(null);