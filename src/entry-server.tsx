import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { AppContent } from "./App";
import { publicPaths } from "./lib/public-pages";
import { PrerenderContext } from "./context/PrerenderContext";
import { supabase } from "./integrations/supabase/client";

export { publicPaths };
export async function prepare() {
  const [episodes, feeds] = await Promise.all([
    supabase.from("episodes").select("*").order("publish_date", { ascending: false }),
    supabase.from("division_feed_configs").select("slug,rss_url,spotify_url,apple_url,youtube_url"),
  ]);
  if (episodes.error || feeds.error) throw new Error("Could not load public podcast content for pre-rendering.");
  return { episodes: episodes.data ?? [], feeds: feeds.data ?? [] };
}
export function render(path: string, snapshot: Awaited<ReturnType<typeof prepare>>) {
  const context: { helmet?: HelmetServerState | null } = {};
  const body = renderToString(
    <HelmetProvider context={context}>
      <PrerenderContext.Provider value={snapshot}>
        <StaticRouter location={path}><AppContent /></StaticRouter>
      </PrerenderContext.Provider>
    </HelmetProvider>,
  );
  const helmet = context.helmet;
  if (!helmet) throw new Error(`Missing head metadata for ${path}`);
  return { body, head: helmet.title.toString() + helmet.meta.toString() + helmet.link.toString() + helmet.script.toString() };
}