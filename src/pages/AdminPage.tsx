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

  const inputStyle = {
    width: "100%",
    background: "#F5F7F8",
    border: "1px solid hsl(var(--border))",
    borderRadius: "4px",
    padding: "12px 14px",
    fontFamily: "var(--font-body)",
    fontSize: "14px",
    color: "hsl(var(--foreground))",
    outline: "none",
    transition: "border-color 0.15s ease",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div style={{ paddingTop: "96px", paddingBottom: "80px" }}>
        <div className="container mx-auto">

          {/* Page header */}
          <div style={{ borderTop: "2px solid #111111", paddingTop: "24px", marginBottom: "36px" }}>
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-body text-muted-foreground hover:text-foreground transition-colors mb-5"
              style={{ fontSize: "13px", fontWeight: 500 }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Network
            </Link>
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div>
                <p className="text-label text-ink mb-2">Platform Administration</p>
                <h1
                  className="font-display text-foreground"
                  style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 600, letterSpacing: "-0.02em" }}
                >
                  Feed Manager
                </h1>
                <p className="font-body text-muted-foreground mt-1" style={{ fontSize: "15px" }}>
                  Connect RSS, Spotify, Apple Podcasts, and YouTube feeds for each division.
                </p>
              </div>
              <div
                className="hidden md:flex items-center gap-3"
                style={{ border: "1px solid hsl(var(--border))", padding: "14px 18px", background: "hsl(var(--surface))", borderRadius: "4px" }}
              >
                <Settings className="w-4 h-4 text-ink" />
                <div>
                  <div className="font-body text-foreground" style={{ fontSize: "13px", fontWeight: 600 }}>
                    {connectedCount} / {divisions.length} Connected
                  </div>
                  <div className="font-body text-muted-foreground" style={{ fontSize: "12px" }}>Divisions with feeds</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

            {/* Division list */}
            <div className="lg:col-span-1" style={{ border: "1px solid hsl(var(--border))", borderRadius: "4px", overflow: "hidden" }}>
              <div style={{ padding: "12px 16px", borderBottom: "1px solid hsl(var(--border))", background: "hsl(var(--surface))" }}>
                <p className="text-label text-muted-foreground">Divisions ({divisions.length})</p>
              </div>
              <div>
                {divisions.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setActiveDivision(d.slug)}
                    className="w-full flex items-center justify-between text-left transition-colors"
                    style={{
                      padding: "12px 16px",
                      borderBottom: "1px solid hsl(var(--border))",
                      borderLeft: `3px solid ${activeDivision === d.slug ? "#1B365D" : "transparent"}`,
                      background: activeDivision === d.slug ? "#EBF0F7" : "transparent",
                      cursor: "pointer",
                    }}
                  >
                    <span
                      className="font-body"
                      style={{ fontSize: "14px", fontWeight: activeDivision === d.slug ? 600 : 400, color: activeDivision === d.slug ? "#1B365D" : "hsl(var(--foreground))" }}
                    >
                      {d.shortName}
                    </span>
                    {savedSlugs.has(d.slug) ? (
                      <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                    ) : hasFeeds(d.slug) ? (
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5" style={{ color: "hsl(var(--border))" }} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Feed editor */}
            <div
              className="lg:col-span-3"
              style={{ border: "1px solid hsl(var(--border))", borderRadius: "4px", overflow: "hidden" }}
            >
              <div
                style={{ padding: "20px 24px", borderBottom: "1px solid hsl(var(--border))", background: "hsl(var(--surface))", display: "flex", alignItems: "center", justifyContent: "space-between" }}
              >
                <div>
                  <h2 className="font-display text-foreground" style={{ fontSize: "20px", fontWeight: 600 }}>
                    {active.name}
                  </h2>
                  <p className="font-body text-muted-foreground mt-0.5" style={{ fontSize: "13px" }}>{active.description}</p>
                </div>
                {savedSlugs.has(activeDivision) && (
                  <div className="flex items-center gap-1.5 text-green-600 font-body" style={{ fontSize: "13px", fontWeight: 500 }}>
                    <CheckCircle className="w-4 h-4" />
                    Saved
                  </div>
                )}
              </div>

              <div style={{ padding: "24px" }} className="space-y-6">
                {/* RSS */}
                <div>
                  <label className="flex items-center gap-2 text-label text-muted-foreground mb-2">
                    <Rss className="w-3.5 h-3.5 text-orange-500" />
                    RSS Feed URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://feeds.example.com/division-podcast"
                    value={config.rssUrl}
                    onChange={(e) => handleChange(activeDivision, "rssUrl", e.target.value)}
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = "#1B365D")}
                    onBlur={e => (e.currentTarget.style.borderColor = "hsl(var(--border))")}
                  />
                  <p className="font-body text-muted-foreground mt-1.5" style={{ fontSize: "12px" }}>
                    Apple Podcasts, Buzzsprout, Podbean, or any standard RSS 2.0 feed
                  </p>
                </div>

                {/* Spotify */}
                <div>
                  <label className="flex items-center gap-2 text-label text-muted-foreground mb-2">
                    <Music2 className="w-3.5 h-3.5 text-green-600" />
                    Spotify Show URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://open.spotify.com/show/XXXXXXXXXXXXXXXXXXXXXXXX"
                    value={config.spotifyUrl}
                    onChange={(e) => handleChange(activeDivision, "spotifyUrl", e.target.value)}
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = "#1B365D")}
                    onBlur={e => (e.currentTarget.style.borderColor = "hsl(var(--border))")}
                  />
                </div>

                {/* Apple */}
                <div>
                  <label className="flex items-center gap-2 text-label text-muted-foreground mb-2">
                    <span className="font-body text-purple-600" style={{ fontSize: "11px", fontWeight: 700 }}>AP</span>
                    Apple Podcasts URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://podcasts.apple.com/us/podcast/XXXXXXXXX"
                    value={config.appleUrl}
                    onChange={(e) => handleChange(activeDivision, "appleUrl", e.target.value)}
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = "#1B365D")}
                    onBlur={e => (e.currentTarget.style.borderColor = "hsl(var(--border))")}
                  />
                </div>

                {/* YouTube */}
                <div>
                  <label className="flex items-center gap-2 text-label text-muted-foreground mb-2">
                    <Youtube className="w-3.5 h-3.5 text-red-600" />
                    YouTube Playlist URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://www.youtube.com/playlist?list=XXXXXXXXXXXXXXXXXXXXXXXXXX"
                    value={config.youtubeUrl}
                    onChange={(e) => handleChange(activeDivision, "youtubeUrl", e.target.value)}
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = "#1B365D")}
                    onBlur={e => (e.currentTarget.style.borderColor = "hsl(var(--border))")}
                  />
                </div>

                {/* Save */}
                <button
                  onClick={() => handleSave(activeDivision)}
                  className="btn-primary w-full justify-center"
                  style={{ fontSize: "14px", padding: "14px 24px" }}
                >
                  <Save className="w-4 h-4" />
                  Save Feed Configuration
                </button>

                {/* Cloud CTA */}
                <div style={{ background: "#EBF0F7", border: "1px solid #C5D4E8", padding: "16px", borderRadius: "4px" }}>
                  <p className="font-body text-ink" style={{ fontSize: "13px", lineHeight: "1.55" }}>
                    <span style={{ fontWeight: 600 }}>Connect Lovable Cloud</span> to persist feed configurations, auto-sync episodes via RSS, and enable real-time updates across all division pages.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Feed status grid */}
          <div
            style={{ marginTop: "24px", border: "1px solid hsl(var(--border))", padding: "24px", background: "hsl(var(--surface))", borderRadius: "4px" }}
          >
            <p className="text-label text-muted-foreground mb-5">Feed Status — All Divisions</p>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {divisions.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setActiveDivision(d.slug)}
                  className="text-left transition-colors"
                  style={{
                    padding: "12px",
                    border: `1px solid ${activeDivision === d.slug ? "#1B365D" : hasFeeds(d.slug) ? "#86efac" : "hsl(var(--border))"}`,
                    background: hasFeeds(d.slug) ? "#f0fdf4" : "white",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  <div className="flex items-center gap-1.5 mb-1.5">
                    {hasFeeds(d.slug) ? (
                      <CheckCircle className="w-3 h-3 text-green-600" />
                    ) : (
                      <AlertCircle className="w-3 h-3" style={{ color: "hsl(var(--border))" }} />
                    )}
                    <span className="font-body text-muted-foreground" style={{ fontSize: "11px" }}>
                      {hasFeeds(d.slug) ? "Live" : "Pending"}
                    </span>
                  </div>
                  <div className="font-body text-foreground truncate" style={{ fontSize: "12px", fontWeight: 500 }}>
                    {d.shortName}
                  </div>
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
