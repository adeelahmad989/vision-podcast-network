import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

function parseDuration(raw: string | null): string {
  if (!raw) return "";
  if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(raw)) return raw;
  const iso = raw.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/i);
  if (iso) {
    const h = parseInt(iso[1] ?? "0");
    const m = parseInt(iso[2] ?? "0");
    const s = parseInt(iso[3] ?? "0");
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    return `${m}:${String(s).padStart(2, "0")}`;
  }
  if (/^\d+$/.test(raw)) {
    const total = parseInt(raw);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    return `${m}:${String(s).padStart(2, "0")}`;
  }
  return raw;
}

function getXmlText(xml: string, tag: string): string {
  const re = new RegExp(`<(?:[^:>]+:)?${tag}[^>]*>([\\s\\S]*?)<\\/(?:[^:>]+:)?${tag}>`, "i");
  const m = xml.match(re);
  return m ? m[1].trim().replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").trim() : "";
}

function getXmlAttr(xml: string, tag: string, attr: string): string {
  const re = new RegExp(`<(?:[^:>]+:)?${tag}[^>]*\\s${attr}="([^"]*)"`, "i");
  const m = xml.match(re);
  return m ? m[1] : "";
}

interface ParsedEpisode {
  guid: string;
  title: string;
  excerpt: string;
  publish_date: string | null;
  duration: string;
  audio_url: string;
  link_url: string;
  thumbnail: string;
}

function parseRssXml(xml: string, divisionSlug: string, maxItems = 10): ParsedEpisode[] {
  const episodes: ParsedEpisode[] = [];
  const itemRegex = /<item[\s>]([\s\S]*?)<\/item>/gi;
  let match;

  while ((match = itemRegex.exec(xml)) !== null && episodes.length < maxItems) {
    const item = match[1];
    const title = getXmlText(item, "title") || "Untitled Episode";
    const guid = getXmlText(item, "guid") || getXmlText(item, "link") || `${divisionSlug}-${title}`;
    const link = getXmlText(item, "link");
    const description = getXmlText(item, "description") || getXmlText(item, "summary") || "";
    const excerpt = description.replace(/<[^>]+>/g, "").slice(0, 300).trim();
    const pubDateStr = getXmlText(item, "pubDate") || getXmlText(item, "published") || getXmlText(item, "updated");
    const publish_date = pubDateStr ? new Date(pubDateStr).toISOString() : null;
    const rawDuration = getXmlText(item, "duration");
    const duration = parseDuration(rawDuration);
    const enclosureUrl = getXmlAttr(item, "enclosure", "url");
    const audio_url = enclosureUrl || getXmlAttr(item, "content", "url") || "";
    const thumbnail =
      getXmlAttr(item, "image", "href") ||
      getXmlAttr(item, "thumbnail", "url") ||
      getXmlText(item, "image") || "";

    episodes.push({ guid, title, excerpt, publish_date, duration, audio_url, link_url: link, thumbnail });
  }

  return episodes;
}

async function syncOne(
  supabase: ReturnType<typeof createClient>,
  cfg: { slug: string; rss_url: string | null }
): Promise<{ synced: number; error?: string }> {
  if (!cfg.rss_url) return { synced: 0, error: "No RSS URL configured" };

  try {
    console.log(`Fetching RSS for ${cfg.slug}`);
    const response = await fetch(cfg.rss_url, {
      headers: { "User-Agent": "VisionPodcastNetwork/1.0" },
      signal: AbortSignal.timeout(6000),
    });

    if (!response.ok) return { synced: 0, error: `HTTP ${response.status}` };

    const xml = await response.text();
    // Truncate XML to reduce parsing overhead — first 200KB is enough for recent episodes
    const xmlTruncated = xml.length > 200000 ? xml.slice(0, 200000) : xml;
    const episodes = parseRssXml(xmlTruncated, cfg.slug, 10);

    if (episodes.length === 0) return { synced: 0, error: "No episodes found in feed" };

    const rows = episodes.map((ep) => ({
      division_slug: cfg.slug,
      guid: ep.guid,
      title: ep.title,
      excerpt: ep.excerpt,
      publish_date: ep.publish_date,
      duration: ep.duration,
      audio_url: ep.audio_url,
      link_url: ep.link_url,
      thumbnail: ep.thumbnail,
      updated_at: new Date().toISOString(),
    }));

    const { error: upsertError } = await supabase
      .from("episodes")
      .upsert(rows, { onConflict: "division_slug,guid" });

    if (upsertError) return { synced: 0, error: upsertError.message };
    return { synced: rows.length };
  } catch (err) {
    return { synced: 0, error: String(err) };
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceKey);

    let targetSlug: string | null = null;
    try {
      const body = await req.json();
      targetSlug = body?.slug ?? null;
    } catch {
      // no body
    }

    let query = supabase.from("division_feed_configs").select("slug, rss_url");
    if (targetSlug) query = query.eq("slug", targetSlug);
    const { data: configs, error: configError } = await query;
    if (configError) throw configError;

    const results: Record<string, { synced: number; error?: string }> = {};

    // Process sequentially to stay within CPU limits
    for (const cfg of configs ?? []) {
      results[cfg.slug] = await syncOne(supabase, cfg);
    }

    return new Response(JSON.stringify({ success: true, results }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("parse-rss error:", err);
    return new Response(
      JSON.stringify({ success: false, error: String(err) }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
