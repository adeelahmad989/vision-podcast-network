import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Settings, Rss, Youtube, Music2, Save, CheckCircle, AlertCircle } from "lucide-react";
import { divisions } from "@/data/divisions";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface FeedConfig {
  rssUrl: string;
  spotifyUrl: string;
  appleUrl: string;
  youtubeUrl: string;
}

const AdminPage = () => {
  const [feedConfigs, setFeedConfigs] = useState<Record<string, FeedConfig>>(
    Object.fromEntries(
      divisions.map((d) => [
        d.slug,
        { rssUrl: d.rssUrl ?? "", spotifyUrl: d.spotifyUrl ?? "", appleUrl: d.appleUrl ?? "", youtubeUrl: d.youtubeUrl ?? "" },
      ])
    )
  );
  const [savedSlugs, setSavedSlugs] = useState<Set<string>>(new Set());
  const [activeDivision, setActiveDivision] = useState(divisions[0].slug);

  const handleChange = (slug: string, field: keyof FeedConfig, value: string) => {
    setFeedConfigs((prev) => ({ ...prev, [slug]: { ...prev[slug], [field]: value } }));
    setSavedSlugs((prev) => { const n = new Set(prev); n.delete(slug); return n; });
  };

  const handleSave = (slug: string) => {
    console.log("Saving feed config for", slug, feedConfigs[slug]);
    setSavedSlugs((prev) => new Set(prev).add(slug));
  };

  const active = divisions.find((d) => d.slug === activeDivision)!;
  const config = feedConfigs[activeDivision];
  const hasFeeds = (slug: string) => {
    const c = feedConfigs[slug];
    return c.rssUrl || c.spotifyUrl || c.appleUrl || c.youtubeUrl;
  };

  const connectedCount = divisions.filter((d) => hasFeeds(d.slug)).length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-6">
          {/* Page header */}
          <div className="border-t-2 border-foreground pt-8 mb-10">
            <Link
              to="/"
              className="inline-flex items-center gap-2 label-overline text-muted-foreground hover:text-foreground transition-colors mb-5"
            >
              <ArrowLeft className="w-3 h-3" />
              Network
            </Link>
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="label-overline text-ink mb-3">Platform Administration</p>
                <h1 className="font-display text-4xl font-bold text-foreground">Feed Manager</h1>
                <p className="font-body text-sm text-muted-foreground mt-2">
                  Connect RSS, Spotify, Apple Podcasts, and YouTube feeds for each division.
                </p>
              </div>
              <div className="hidden md:flex items-center gap-3 bg-surface border border-border px-5 py-3">
                <Settings className="w-4 h-4 text-ink" />
                <div>
                  <div className="font-body text-xs font-semibold text-foreground">{connectedCount} / {divisions.length} Connected</div>
                  <div className="font-body text-[10px] text-muted-foreground">Divisions with feeds</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* ── Division list ── */}
            <div className="lg:col-span-1 bg-background border border-border">
              <div className="px-4 py-3 border-b border-border bg-surface">
                <p className="label-overline text-muted-foreground">Divisions ({divisions.length})</p>
              </div>
              <div className="divide-y divide-border">
                {divisions.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setActiveDivision(d.slug)}
                    className={`w-full flex items-center justify-between px-4 py-3.5 text-left transition-colors ${
                      activeDivision === d.slug
                        ? "bg-ink text-white border-l-2 border-l-ink"
                        : "hover:bg-surface border-l-2 border-l-transparent"
                    }`}
                  >
                    <span className={`font-body text-sm ${activeDivision === d.slug ? "text-white font-medium" : "text-foreground"}`}>
                      {d.shortName}
                    </span>
                    <span>
                      {savedSlugs.has(d.slug) ? (
                        <CheckCircle className={`w-3.5 h-3.5 ${activeDivision === d.slug ? "text-ink-light" : "text-green-500"}`} />
                      ) : hasFeeds(d.slug) ? (
                        <div className="w-2 h-2 rounded-full bg-green-400" />
                      ) : (
                        <AlertCircle className="w-3.5 h-3.5 text-border" />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* ── Feed editor ── */}
            <div className="lg:col-span-3 bg-background border border-border">
              <div className="px-6 py-5 border-b border-border flex items-center justify-between bg-surface">
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground">{active.name}</h2>
                  <p className="font-body text-xs text-muted-foreground mt-0.5">{active.description}</p>
                </div>
                {savedSlugs.has(activeDivision) && (
                  <div className="flex items-center gap-1.5 text-green-600 font-body text-xs font-medium">
                    <CheckCircle className="w-4 h-4" />
                    Saved
                  </div>
                )}
              </div>

              <div className="p-6 space-y-6">
                {/* RSS */}
                <div>
                  <label className="flex items-center gap-2 label-overline text-muted-foreground mb-2">
                    <Rss className="w-3 h-3 text-orange-500" />
                    RSS Feed URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://feeds.example.com/division-podcast"
                    value={config.rssUrl}
                    onChange={(e) => handleChange(activeDivision, "rssUrl", e.target.value)}
                    className="w-full bg-background border border-border hover:border-ink/40 focus:border-ink focus:outline-none px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                  />
                  <p className="font-body text-xs text-muted-foreground/60 mt-1.5">
                    Apple Podcasts, Buzzsprout, Podbean, or any standard RSS 2.0 feed
                  </p>
                </div>

                {/* Spotify */}
                <div>
                  <label className="flex items-center gap-2 label-overline text-muted-foreground mb-2">
                    <Music2 className="w-3 h-3 text-green-600" />
                    Spotify Show URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://open.spotify.com/show/XXXXXXXXXXXXXXXXXXXXXXXX"
                    value={config.spotifyUrl}
                    onChange={(e) => handleChange(activeDivision, "spotifyUrl", e.target.value)}
                    className="w-full bg-background border border-border hover:border-ink/40 focus:border-ink focus:outline-none px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                  />
                </div>

                {/* Apple */}
                <div>
                  <label className="flex items-center gap-2 label-overline text-muted-foreground mb-2">
                    <span className="w-3 h-3 flex items-center justify-center text-[10px] text-purple-600 font-bold">AP</span>
                    Apple Podcasts URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://podcasts.apple.com/us/podcast/XXXXXXXXX"
                    value={config.appleUrl}
                    onChange={(e) => handleChange(activeDivision, "appleUrl", e.target.value)}
                    className="w-full bg-background border border-border hover:border-ink/40 focus:border-ink focus:outline-none px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                  />
                </div>

                {/* YouTube */}
                <div>
                  <label className="flex items-center gap-2 label-overline text-muted-foreground mb-2">
                    <Youtube className="w-3 h-3 text-red-600" />
                    YouTube Playlist URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://www.youtube.com/playlist?list=XXXXXXXXXXXXXXXXXXXXXXXXXX"
                    value={config.youtubeUrl}
                    onChange={(e) => handleChange(activeDivision, "youtubeUrl", e.target.value)}
                    className="w-full bg-background border border-border hover:border-ink/40 focus:border-ink focus:outline-none px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                  />
                </div>

                {/* Save */}
                <button
                  onClick={() => handleSave(activeDivision)}
                  className="bg-charcoal hover:bg-charcoal-mid text-white w-full py-3.5 font-body text-[11px] tracking-[0.12em] uppercase font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Feed Configuration
                </button>

                {/* Cloud CTA */}
                <div className="bg-ink-pale border border-ink/20 p-4">
                  <p className="font-body text-xs text-ink leading-relaxed">
                    <span className="font-semibold">Connect Lovable Cloud</span> to persist feed configurations, auto-sync episodes via RSS, and enable real-time updates across all division pages.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Feed status overview */}
          <div className="mt-8 bg-surface border border-border p-6">
            <p className="label-overline text-muted-foreground mb-6">Feed Status — All Divisions</p>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {divisions.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setActiveDivision(d.slug)}
                  className={`p-3 border text-left transition-all hover:border-ink/40 ${
                    hasFeeds(d.slug) ? "border-green-500/30 bg-green-50" : "border-border bg-background"
                  } ${activeDivision === d.slug ? "border-ink ring-1 ring-ink/20" : ""}`}
                >
                  <div className="flex items-center gap-1.5 mb-1.5">
                    {hasFeeds(d.slug) ? (
                      <CheckCircle className="w-3 h-3 text-green-500" />
                    ) : (
                      <AlertCircle className="w-3 h-3 text-border" />
                    )}
                    <span className="font-body text-[10px] text-muted-foreground">
                      {hasFeeds(d.slug) ? "Live" : "Pending"}
                    </span>
                  </div>
                  <div className="font-body text-xs font-medium text-foreground truncate">{d.shortName}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AdminPage;
