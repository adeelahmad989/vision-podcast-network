import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Parse ISO 8601 duration (PT1H2M3S) or raw "HH:MM:SS" strings into readable form
function parseDuration(raw: string | null): string {
  if (!raw) return "";
  // Already HH:MM:SS or MM:SS
  if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(raw)) return raw;
  // ISO 8601
  const iso = raw.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/i);
  if (iso) {
    const h = parseInt(iso[1] ?? "0");
    const m = parseInt(iso[2] ?? "0");
    const s = parseInt(iso[3] ?? "0");
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    return `${m}:${String(s).padStart(2, "0")}`;
  }
  // Seconds-only number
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
  // Handles both <tag>value</tag> and <ns:tag>value</ns:tag>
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

function parseRssXml(xml: string, divisionSlug: string): ParsedEpisode[] {
  const episodes: ParsedEpisode[] = [];

  // Split into <item> blocks
  const itemRegex = /<item[\s>]([\s\S]*?)<\/item>/gi;
  let match;

  while ((match = itemRegex.exec(xml)) !== null) {
    const item = match[1];

    const title = getXmlText(item, "title") || "Untitled Episode";
    const guid = getXmlText(item, "guid") || getXmlText(item, "link") || `${divisionSlug}-${title}`;
    const link = getXmlText(item, "link");
    const description = getXmlText(item, "description") || getXmlText(item, "summary") || "";
    const excerpt = description.replace(/<[^>]+>/g, "").slice(0, 400).trim();

    const pubDateStr = getXmlText(item, "pubDate") || getXmlText(item, "published") || getXmlText(item, "updated");
    const publish_date = pubDateStr ? new Date(pubDateStr).toISOString() : null;

    const rawDuration = getXmlText(item, "duration");
    const duration = parseDuration(rawDuration);

    // Audio URL from enclosure
    const enclosureUrl = getXmlAttr(item, "enclosure", "url");
    const audio_url = enclosureUrl || getXmlAttr(item, "content", "url") || "";

    // Thumbnail from itunes:image or media:thumbnail
    const thumbnail =
      getXmlAttr(item, "image", "href") ||
      getXmlAttr(item, "thumbnail", "url") ||
      getXmlText(item, "image") || "";

    episodes.push({ guid, title, excerpt, publish_date, duration, audio_url, link_url: link, thumbnail });
  }

  return episodes;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceKey);

    // Get the slug from the request body (optional: sync a single division)
    let targetSlug: string | null = null;
    try {
      const body = await req.json();
      targetSlug = body?.slug ?? null;
    } catch {
      // no body — sync all
    }

    // Fetch feed configs from DB
    let query = supabase.from("division_feed_configs").select("slug, rss_url");
    if (targetSlug) query = query.eq("slug", targetSlug);
    const { data: configs, error: configError } = await query;

    if (configError) throw configError;

    const results: Record<string, { synced: number; error?: string }> = {};

    for (const cfg of configs ?? []) {
      if (!cfg.rss_url) {
        results[cfg.slug] = { synced: 0, error: "No RSS URL configured" };
        continue;
      }

      try {
        console.log(`Fetching RSS for ${cfg.slug}: ${cfg.rss_url}`);
        const response = await fetch(cfg.rss_url, {
          headers: { "User-Agent": "VisionPodcastNetwork/1.0 RSS Parser" },
        });

        if (!response.ok) {
          results[cfg.slug] = { synced: 0, error: `HTTP ${response.status}` };
          continue;
        }

        const xml = await response.text();
        const episodes = parseRssXml(xml, cfg.slug);

        if (episodes.length === 0) {
          results[cfg.slug] = { synced: 0, error: "No episodes found in feed" };
          continue;
        }

        // Upsert episodes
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

        if (upsertError) {
          results[cfg.slug] = { synced: 0, error: upsertError.message };
        } else {
          results[cfg.slug] = { synced: episodes.length };
        }
      } catch (err) {
        results[cfg.slug] = { synced: 0, error: String(err) };
      }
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
