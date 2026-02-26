import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Settings, Rss, Youtube, Music2, Save, CheckCircle, AlertCircle, Loader2, LogOut, KeyRound, Eye, EyeOff, Users, Download } from "lucide-react";
import { divisions } from "@/data/divisions";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";

interface FeedConfig {
  rssUrl: string;
  spotifyUrl: string;
  appleUrl: string;
  youtubeUrl: string;
}

const defaultConfigs = (): Record<string, FeedConfig> =>
  Object.fromEntries(
    divisions.map((d) => [
      d.slug,
      { rssUrl: d.rssUrl ?? "", spotifyUrl: d.spotifyUrl ?? "", appleUrl: d.appleUrl ?? "", youtubeUrl: d.youtubeUrl ?? "" },
    ])
  );

const AdminPage = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [feedConfigs, setFeedConfigs] = useState<Record<string, FeedConfig>>(defaultConfigs());
  const [savedSlugs, setSavedSlugs] = useState<Set<string>>(new Set());
  const [savingSlug, setSavingSlug] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [syncingSlug, setSyncingSlug] = useState<string | null>(null);
  const [syncResult, setSyncResult] = useState<string | null>(null);
  const [activeDivision, setActiveDivision] = useState(divisions[0].slug);
  const [loading, setLoading] = useState(true);

  // Load persisted configs from the database on mount
  useEffect(() => {
    const fetchConfigs = async () => {
      const { data, error } = await supabase
        .from("division_feed_configs")
        .select("slug, rss_url, spotify_url, apple_url, youtube_url");
      if (!error && data) {
        setFeedConfigs((prev) => {
          const next = { ...prev };
          data.forEach((row) => {
            if (next[row.slug]) {
              next[row.slug] = {
                rssUrl: row.rss_url ?? "",
                spotifyUrl: row.spotify_url ?? "",
                appleUrl: row.apple_url ?? "",
                youtubeUrl: row.youtube_url ?? "",
              };
            }
          });
          return next;
        });
      }
      setLoading(false);
    };
    fetchConfigs();
  }, []);

  const handleChange = (slug: string, field: keyof FeedConfig, value: string) => {
    setFeedConfigs((prev) => ({
      ...prev,
      [slug]: { ...prev[slug], [field]: value },
    }));
    setSavedSlugs((prev) => {
      const next = new Set(prev);
      next.delete(slug);
      return next;
    });
  };

  const handleSave = async (slug: string) => {
    setSavingSlug(slug);
    setSaveError(null);
    setSyncResult(null);
    const cfg = feedConfigs[slug];
    const { error } = await supabase
      .from("division_feed_configs")
      .upsert(
        {
          slug,
          rss_url: cfg.rssUrl,
          spotify_url: cfg.spotifyUrl,
          apple_url: cfg.appleUrl,
          youtube_url: cfg.youtubeUrl,
        },
        { onConflict: "slug" }
      );
    setSavingSlug(null);
    if (error) {
      setSaveError(`Save failed: ${error.message}`);
    } else {
      setSavedSlugs((prev) => new Set(prev).add(slug));
    }
  };

  const handleSyncFeed = async (slug: string) => {
    setSyncingSlug(slug);
    setSyncResult(null);
    setSaveError(null);
    try {
      const { data, error } = await supabase.functions.invoke("parse-rss", {
        body: { slug },
      });
      if (error) throw error;
      const result = data?.results?.[slug];
      if (result?.error) {
        setSyncResult(`Sync error: ${result.error}`);
      } else {
        setSyncResult(`✓ Synced ${result?.synced ?? 0} episode(s)`);
      }
    } catch (err: unknown) {
      setSyncResult(`Sync failed: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setSyncingSlug(null);
    }
  };

  const [activeTab, setActiveTab] = useState<"feeds" | "subscribers">("feeds");
  const [subscribers, setSubscribers] = useState<{ id: string; email: string; subscribed_at: string }[]>([]);
  const [subscribersLoading, setSubscribersLoading] = useState(false);

  useEffect(() => {
    if (activeTab === "subscribers") {
      setSubscribersLoading(true);
      supabase
        .from("newsletter_subscribers")
        .select("id, email, subscribed_at")
        .order("subscribed_at", { ascending: false })
        .then(({ data }) => {
          setSubscribers(data ?? []);
          setSubscribersLoading(false);
        });
    }
  }, [activeTab]);

  const exportCSV = () => {
    const header = "email,subscribed_at";
    const rows = subscribers.map((s) => `${s.email},${s.subscribed_at}`).join("\n");
    const blob = new Blob([`${header}\n${rows}`], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const [showPasswordSection, setShowPasswordSection] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const handleChangePassword = async () => {
    setPasswordError(null);
    setPasswordSuccess(false);
    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError("Password must be at least 8 characters.");
      return;
    }
    setPasswordSaving(true);
    // Re-authenticate first
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: user?.email ?? "",
      password: currentPassword,
    });
    if (signInError) {
      setPasswordError("Current password is incorrect.");
      setPasswordSaving(false);
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setPasswordSaving(false);
    if (error) {
      setPasswordError(error.message);
    } else {
      setPasswordSuccess(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
  };

  const active = divisions.find((d) => d.slug === activeDivision)!;
  const config = feedConfigs[activeDivision];

  const hasFeeds = (slug: string) => {
    const c = feedConfigs[slug];
    return c.rssUrl || c.spotifyUrl || c.appleUrl || c.youtubeUrl;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gold" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-2 font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors mb-4"
              >
                <ArrowLeft className="w-3 h-3" />
                Network
              </Link>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Admin Portal
              </h1>
              <p className="font-body text-sm text-muted-foreground mt-2">
                Manage division podcast feeds — RSS, Spotify, Apple Podcasts, YouTube
              </p>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-2 bg-surface border border-border px-4 py-2">
                <Settings className="w-4 h-4 text-gold" />
                <span className="font-body text-xs text-muted-foreground">Feed Manager</span>
              </div>
              <button
                onClick={async () => { await signOut(); navigate("/admin/login"); }}
                className="flex items-center gap-2 border border-border px-4 py-2 font-body text-xs text-muted-foreground hover:text-foreground hover:border-gold/40 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          </div>

          {/* ── Tabs ── */}
          <div className="flex items-center gap-0 mb-6 border-b border-border">
            <button
              onClick={() => setActiveTab("feeds")}
              className={`flex items-center gap-2 px-5 py-3 font-body text-xs tracking-widest uppercase transition-colors border-b-2 -mb-px ${
                activeTab === "feeds"
                  ? "border-gold text-gold"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              Feed Manager
            </button>
            <button
              onClick={() => setActiveTab("subscribers")}
              className={`flex items-center gap-2 px-5 py-3 font-body text-xs tracking-widest uppercase transition-colors border-b-2 -mb-px ${
                activeTab === "subscribers"
                  ? "border-gold text-gold"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              Subscribers
            </button>
          </div>

          {activeTab === "subscribers" ? (
            <div className="bg-surface border border-border">
              <div className="p-6 border-b border-border flex items-center justify-between">
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground">Newsletter Subscribers</h2>
                  <p className="font-body text-xs text-muted-foreground mt-1">
                    {subscribersLoading ? "Loading…" : `${subscribers.length} subscriber${subscribers.length !== 1 ? "s" : ""}`}
                  </p>
                </div>
                {subscribers.length > 0 && (
                  <button
                    onClick={exportCSV}
                    className="flex items-center gap-2 border border-border px-4 py-2 font-body text-xs tracking-widest uppercase text-muted-foreground hover:border-gold/40 hover:text-gold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export CSV
                  </button>
                )}
              </div>
              {subscribersLoading ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="w-6 h-6 animate-spin text-gold" />
                </div>
              ) : subscribers.length === 0 ? (
                <div className="py-16 text-center">
                  <Users className="w-8 h-8 text-muted-foreground/30 mx-auto mb-3" />
                  <p className="font-body text-sm text-muted-foreground">No subscribers yet.</p>
                  <p className="font-body text-xs text-muted-foreground/60 mt-1">
                    Subscribers appear here once they sign up on the homepage.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {subscribers.map((s, i) => (
                    <div key={s.id} className="flex items-center justify-between px-6 py-3">
                      <div className="flex items-center gap-4">
                        <span className="font-body text-xs text-muted-foreground/40 w-6 text-right">{i + 1}</span>
                        <span className="font-body text-sm text-foreground">{s.email}</span>
                      </div>
                      <span className="font-body text-xs text-muted-foreground">
                        {new Date(s.subscribed_at).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* ── Division list ── */}
            <div className="bg-surface border border-border">
              <div className="p-4 border-b border-border">
                <h2 className="font-body text-xs tracking-widest uppercase text-muted-foreground">
                  Divisions ({divisions.length})
                </h2>
              </div>
              <div className="divide-y divide-border">
                {divisions.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setActiveDivision(d.slug)}
                    className={`w-full flex items-center justify-between p-4 text-left transition-colors ${
                      activeDivision === d.slug
                        ? "bg-gold/10 border-l-2 border-l-gold"
                        : "hover:bg-surface-hover border-l-2 border-l-transparent"
                    }`}
                  >
                    <span className={`font-body text-sm ${activeDivision === d.slug ? "text-gold font-semibold" : "text-foreground"}`}>
                      {d.shortName}
                    </span>
                    <span>
                      {savedSlugs.has(d.slug) ? (
                        <CheckCircle className="w-3.5 h-3.5 text-green-400" />
                      ) : hasFeeds(d.slug) ? (
                        <div className="w-2 h-2 rounded-full bg-green-400/60" />
                      ) : (
                        <AlertCircle className="w-3.5 h-3.5 text-muted-foreground/30" />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* ── Feed editor ── */}
            <div className="lg:col-span-2 bg-surface border border-border">
              <div className="p-6 border-b border-border flex items-center justify-between">
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    {active.name}
                  </h2>
                  <p className="font-body text-xs text-muted-foreground mt-1">{active.description}</p>
                </div>
                {savedSlugs.has(activeDivision) && (
                  <div className="flex items-center gap-1.5 text-green-400 font-body text-xs">
                    <CheckCircle className="w-4 h-4" />
                    Saved
                  </div>
                )}
              </div>

              <div className="p-6 space-y-6">
                {/* RSS */}
                <div>
                  <label className="flex items-center gap-2 font-body text-xs tracking-widest uppercase text-muted-foreground mb-2">
                    <Rss className="w-3 h-3 text-orange-400" />
                    RSS Feed URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://feeds.example.com/division-podcast"
                    value={config.rssUrl}
                    onChange={(e) => handleChange(activeDivision, "rssUrl", e.target.value)}
                    className="w-full bg-background border border-border hover:border-gold/40 focus:border-gold focus:outline-none px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                  />
                  <p className="font-body text-xs text-muted-foreground/60 mt-1.5">
                    Apple Podcasts, Buzzsprout, Podbean, or any standard RSS 2.0 feed
                  </p>
                </div>

                {/* Spotify */}
                <div>
                  <label className="flex items-center gap-2 font-body text-xs tracking-widest uppercase text-muted-foreground mb-2">
                    <Music2 className="w-3 h-3 text-green-400" />
                    Spotify Show URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://open.spotify.com/show/XXXXXXXXXXXXXXXXXXXXXXXX"
                    value={config.spotifyUrl}
                    onChange={(e) => handleChange(activeDivision, "spotifyUrl", e.target.value)}
                    className="w-full bg-background border border-border hover:border-gold/40 focus:border-gold focus:outline-none px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                  />
                </div>

                {/* Apple Podcasts */}
                <div>
                  <label className="flex items-center gap-2 font-body text-xs tracking-widest uppercase text-muted-foreground mb-2">
                    <span className="text-purple-400 text-xs">🎙</span>
                    <span>Apple Podcasts URL</span>
                  </label>
                  <input
                    type="url"
                    placeholder="https://podcasts.apple.com/us/podcast/XXXXXXXXX"
                    value={config.appleUrl}
                    onChange={(e) => handleChange(activeDivision, "appleUrl", e.target.value)}
                    className="w-full bg-background border border-border hover:border-gold/40 focus:border-gold focus:outline-none px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                  />
                </div>

                {/* YouTube */}
                <div>
                  <label className="flex items-center gap-2 font-body text-xs tracking-widest uppercase text-muted-foreground mb-2">
                    <Youtube className="w-3 h-3 text-red-400" />
                    YouTube Playlist URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://www.youtube.com/playlist?list=XXXXXXXXXXXXXXXXXXXXXXXXXX"
                    value={config.youtubeUrl}
                    onChange={(e) => handleChange(activeDivision, "youtubeUrl", e.target.value)}
                    className="w-full bg-background border border-border hover:border-gold/40 focus:border-gold focus:outline-none px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                  />
                </div>

                {/* Save + Sync */}
                <div className="flex gap-3">
                  <button
                    onClick={() => handleSave(activeDivision)}
                    disabled={savingSlug === activeDivision}
                    className="gradient-gold flex-1 py-3.5 font-body text-sm tracking-widest uppercase font-semibold text-primary-foreground hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {savingSlug === activeDivision ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    {savingSlug === activeDivision ? "Saving…" : "Save Config"}
                  </button>
                  <button
                    onClick={() => handleSyncFeed(activeDivision)}
                    disabled={syncingSlug === activeDivision || !feedConfigs[activeDivision]?.rssUrl}
                    className="border border-border px-5 py-3.5 font-body text-sm tracking-widest uppercase font-semibold text-foreground hover:border-gold/40 hover:text-gold transition-colors flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {syncingSlug === activeDivision ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Rss className="w-4 h-4" />
                    )}
                    {syncingSlug === activeDivision ? "Syncing…" : "Sync RSS"}
                  </button>
                </div>

                {saveError && (
                  <div className="flex items-start gap-2 bg-destructive/10 border border-destructive/30 p-3">
                    <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                    <p className="font-body text-xs text-destructive">{saveError}</p>
                  </div>
                )}
                {syncResult && (
                  <div className={`flex items-start gap-2 p-3 border ${syncResult.startsWith("✓") ? "bg-green-500/10 border-green-500/30" : "bg-destructive/10 border-destructive/30"}`}>
                    {syncResult.startsWith("✓") ? (
                      <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                    )}
                    <p className={`font-body text-xs ${syncResult.startsWith("✓") ? "text-green-400" : "text-destructive"}`}>{syncResult}</p>
                  </div>
                )}

                <div className="bg-background/50 border border-gold/20 p-4">
                  <p className="font-body text-xs text-muted-foreground leading-relaxed">
                    <span className="text-gold font-semibold">Lovable Cloud connected.</span> Feed configurations are persisted to the database and will survive page refreshes.
                  </p>
                </div>
              </div>
            </div>
          </div>
          )}

          {activeTab === "feeds" && (
            <>
              {/* Change Password */}
              <div className="mt-8 bg-surface border border-border">
                <button
                  onClick={() => { setShowPasswordSection((v) => !v); setPasswordError(null); setPasswordSuccess(false); }}
                  className="w-full flex items-center justify-between p-6 hover:bg-surface-hover transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <KeyRound className="w-4 h-4 text-gold" />
                    <span className="font-body text-sm font-semibold text-foreground">Change Password</span>
                  </div>
                  <span className="font-body text-xs text-muted-foreground">{showPasswordSection ? "Hide" : "Expand"}</span>
                </button>
                {showPasswordSection && (
                  <div className="px-6 pb-6 space-y-4 border-t border-border pt-6">
                    <div>
                      <label className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Current Password</label>
                      <div className="relative">
                        <input
                          type={showCurrent ? "text" : "password"}
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="Enter current password"
                          className="w-full bg-background border border-border hover:border-gold/40 focus:border-gold focus:outline-none px-4 py-3 pr-10 font-body text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                        />
                        <button type="button" onClick={() => setShowCurrent((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                          {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2 block">New Password</label>
                      <div className="relative">
                        <input
                          type={showNew ? "text" : "password"}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Min. 8 characters"
                          className="w-full bg-background border border-border hover:border-gold/40 focus:border-gold focus:outline-none px-4 py-3 pr-10 font-body text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                        />
                        <button type="button" onClick={() => setShowNew((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                          {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Confirm New Password</label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Repeat new password"
                        className="w-full bg-background border border-border hover:border-gold/40 focus:border-gold focus:outline-none px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                      />
                    </div>
                    {passwordError && (
                      <p className="font-body text-xs text-destructive flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5" /> {passwordError}
                      </p>
                    )}
                    {passwordSuccess && (
                      <p className="font-body text-xs text-green-400 flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5" /> Password updated successfully.
                      </p>
                    )}
                    <button
                      onClick={handleChangePassword}
                      disabled={passwordSaving || !currentPassword || !newPassword || !confirmPassword}
                      className="gradient-gold px-6 py-3 font-body text-xs tracking-widest uppercase font-semibold text-primary-foreground hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
                    >
                      {passwordSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
                      {passwordSaving ? "Updating…" : "Update Password"}
                    </button>
                  </div>
                )}
              </div>

              {/* Network overview */}
              <div className="mt-8 bg-surface border border-border p-6">
                <h3 className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-6">
                  Feed Status Overview
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {divisions.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => { setActiveTab("feeds"); setActiveDivision(d.slug); }}
                      className={`p-3 border text-left transition-all ${
                        hasFeeds(d.slug) ? "border-green-500/30 bg-green-500/5" : "border-border"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        {hasFeeds(d.slug) ? (
                          <CheckCircle className="w-3 h-3 text-green-400" />
                        ) : (
                          <AlertCircle className="w-3 h-3 text-muted-foreground/30" />
                        )}
                      </div>
                      <div className="font-body text-xs text-foreground font-medium truncate">{d.shortName}</div>
                      <div className="font-body text-[10px] text-muted-foreground mt-0.5">
                        {hasFeeds(d.slug) ? "Connected" : "No feed"}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AdminPage;
