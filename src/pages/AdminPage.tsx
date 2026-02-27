import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft, Settings, Rss, Youtube, Music2, Save,
  CheckCircle, AlertCircle, Loader2, LogOut, KeyRound,
  Eye, EyeOff, Users, Download, Radio, ChevronRight,
  RefreshCw, Shield,
} from "lucide-react";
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

/* ── Shared input style ─────────────────────────────────── */
const inputCls =
  "w-full rounded-xl bg-background/60 border border-border/60 hover:border-blue/30 focus:border-blue/60 focus:outline-none focus:ring-2 focus:ring-blue/10 px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/40 transition-all";

/* ── Field wrapper ──────────────────────────────────────── */
const Field = ({
  label, icon, hint, children,
}: {
  label: string; icon: React.ReactNode; hint?: string; children: React.ReactNode;
}) => (
  <div>
    <label className="flex items-center gap-2 font-body text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">
      {icon}
      {label}
    </label>
    {children}
    {hint && <p className="font-body text-xs text-muted-foreground/50 mt-1.5">{hint}</p>}
  </div>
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
  const [activeTab, setActiveTab] = useState<"feeds" | "subscribers">("feeds");
  const [subscribers, setSubscribers] = useState<{ id: string; email: string; subscribed_at: string }[]>([]);
  const [subscribersLoading, setSubscribersLoading] = useState(false);
  const [showPasswordSection, setShowPasswordSection] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState(false);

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

  const handleChange = (slug: string, field: keyof FeedConfig, value: string) => {
    setFeedConfigs((prev) => ({ ...prev, [slug]: { ...prev[slug], [field]: value } }));
    setSavedSlugs((prev) => { const n = new Set(prev); n.delete(slug); return n; });
  };

  const handleSave = async (slug: string) => {
    setSavingSlug(slug); setSaveError(null); setSyncResult(null);
    const cfg = feedConfigs[slug];
    const { error } = await supabase.from("division_feed_configs").upsert(
      { slug, rss_url: cfg.rssUrl, spotify_url: cfg.spotifyUrl, apple_url: cfg.appleUrl, youtube_url: cfg.youtubeUrl },
      { onConflict: "slug" }
    );
    setSavingSlug(null);
    if (error) setSaveError(`Save failed: ${error.message}`);
    else setSavedSlugs((prev) => new Set(prev).add(slug));
  };

  const handleSyncFeed = async (slug: string) => {
    setSyncingSlug(slug); setSyncResult(null); setSaveError(null);
    try {
      const { data, error } = await supabase.functions.invoke("parse-rss", { body: { slug } });
      if (error) throw error;
      const result = data?.results?.[slug];
      if (result?.error) setSyncResult(`Sync error: ${result.error}`);
      else setSyncResult(`✓ Synced ${result?.synced ?? 0} episode(s)`);
    } catch (err: unknown) {
      setSyncResult(`Sync failed: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setSyncingSlug(null);
    }
  };

  const exportCSV = () => {
    const blob = new Blob([`email,subscribed_at\n${subscribers.map((s) => `${s.email},${s.subscribed_at}`).join("\n")}`], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const handleChangePassword = async () => {
    setPasswordError(null); setPasswordSuccess(false);
    if (newPassword !== confirmPassword) { setPasswordError("New passwords do not match."); return; }
    if (newPassword.length < 8) { setPasswordError("Password must be at least 8 characters."); return; }
    setPasswordSaving(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({ email: user?.email ?? "", password: currentPassword });
    if (signInError) { setPasswordError("Current password is incorrect."); setPasswordSaving(false); return; }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setPasswordSaving(false);
    if (error) setPasswordError(error.message);
    else { setPasswordSuccess(true); setCurrentPassword(""); setNewPassword(""); setConfirmPassword(""); }
  };

  const active = divisions.find((d) => d.slug === activeDivision)!;
  const config = feedConfigs[activeDivision];
  const hasFeeds = (slug: string) => { const c = feedConfigs[slug]; return c.rssUrl || c.spotifyUrl || c.appleUrl || c.youtubeUrl; };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl gradient-blue flex items-center justify-center shadow-[0_0_24px_hsl(217_91%_60%_/_0.4)] animate-pulse">
            <Radio className="w-5 h-5 text-white" />
          </div>
          <p className="font-body text-sm text-muted-foreground">Loading admin portal…</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "feeds" as const, label: "Feed Manager", icon: <Settings className="w-3.5 h-3.5" /> },
    { id: "subscribers" as const, label: "Subscribers", icon: <Users className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-6">

          {/* ── Page header ─────────────────────────────────────── */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10">
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-muted-foreground hover:text-foreground transition-colors mb-4 group"
              >
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                Back to Network
              </Link>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl gradient-blue flex items-center justify-center shadow-[0_0_16px_hsl(217_91%_60%_/_0.35)]">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <h1 className="font-display text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
                  Admin Portal
                </h1>
              </div>
              <p className="font-body text-sm text-muted-foreground">
                Manage division podcast feeds — RSS, Spotify, Apple Podcasts, YouTube
              </p>
            </div>
            <div className="flex items-center gap-2">
              {user?.email && (
                <div className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface border border-border/60">
                  <div className="w-6 h-6 rounded-full gradient-blue flex items-center justify-center text-white font-bold text-xs">
                    {user.email[0].toUpperCase()}
                  </div>
                  <span className="font-body text-xs text-muted-foreground">{user.email}</span>
                </div>
              )}
              <button
                onClick={async () => { await signOut(); navigate("/admin/login"); }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-body text-sm font-medium text-muted-foreground hover:text-foreground border border-border/60 hover:border-blue/30 hover:bg-surface transition-all"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          </div>

          {/* ── Tabs ─────────────────────────────────────────────── */}
          <div className="flex items-center gap-1 mb-8 p-1 rounded-xl bg-surface border border-border/50 w-fit">
            {tabs.map(({ id, label, icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-body text-sm font-semibold transition-all ${
                  activeTab === id
                    ? "bg-blue text-white shadow-[0_0_16px_hsl(217_91%_60%_/_0.35)]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {icon}
                {label}
              </button>
            ))}
          </div>

          {/* ══════════════════════════════════════════════════════ */}
          {/* SUBSCRIBERS TAB                                        */}
          {/* ══════════════════════════════════════════════════════ */}
          {activeTab === "subscribers" && (
            <div className="rounded-2xl border border-border/60 overflow-hidden" style={{ background: "hsl(222 18% 9% / 0.6)", backdropFilter: "blur(16px)" }}>
              {/* Card header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue/10 border border-blue/20 flex items-center justify-center">
                    <Users className="w-4 h-4 text-blue" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-foreground">Newsletter Subscribers</h2>
                    <p className="font-body text-xs text-muted-foreground mt-0.5">
                      {subscribersLoading ? "Loading…" : `${subscribers.length} subscriber${subscribers.length !== 1 ? "s" : ""} total`}
                    </p>
                  </div>
                </div>
                {subscribers.length > 0 && (
                  <button
                    onClick={exportCSV}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-body text-sm font-semibold text-blue bg-blue/8 border border-blue/20 hover:bg-blue/15 hover:border-blue/35 transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export CSV
                  </button>
                )}
              </div>

              {subscribersLoading ? (
                <div className="flex items-center justify-center py-20">
                  <Loader2 className="w-6 h-6 animate-spin text-blue" />
                </div>
              ) : subscribers.length === 0 ? (
                <div className="py-20 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-surface border border-border/50 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-muted-foreground/30" />
                  </div>
                  <p className="font-body text-sm text-muted-foreground">No subscribers yet.</p>
                  <p className="font-body text-xs text-muted-foreground/50 mt-1">Subscribers appear here once they sign up via the homepage.</p>
                </div>
              ) : (
                <>
                  {/* Table header */}
                  <div className="grid grid-cols-12 px-6 py-3 border-b border-border/50 bg-surface/40">
                    <span className="col-span-1 font-body text-[10px] tracking-widest uppercase text-muted-foreground/60">#</span>
                    <span className="col-span-7 font-body text-[10px] tracking-widest uppercase text-muted-foreground/60">Email</span>
                    <span className="col-span-4 font-body text-[10px] tracking-widest uppercase text-muted-foreground/60 text-right">Subscribed</span>
                  </div>
                  <div className="divide-y divide-border/30">
                    {subscribers.map((s, i) => (
                      <div
                        key={s.id}
                        className="grid grid-cols-12 items-center px-6 py-3.5 hover:bg-surface/40 transition-colors group"
                      >
                        <span className="col-span-1 font-body text-xs tabular-nums text-muted-foreground/40">{i + 1}</span>
                        <div className="col-span-7 flex items-center gap-3">
                          <div
                            className="w-7 h-7 rounded-full gradient-blue flex items-center justify-center font-display text-xs font-bold text-white shrink-0"
                          >
                            {s.email[0].toUpperCase()}
                          </div>
                          <span className="font-body text-sm text-foreground group-hover:text-blue transition-colors">{s.email}</span>
                        </div>
                        <span className="col-span-4 font-body text-xs text-muted-foreground text-right">
                          {new Date(s.subscribed_at).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ══════════════════════════════════════════════════════ */}
          {/* FEEDS TAB                                              */}
          {/* ══════════════════════════════════════════════════════ */}
          {activeTab === "feeds" && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Division list */}
                <div className="rounded-2xl border border-border/60 overflow-hidden" style={{ background: "hsl(222 18% 9% / 0.6)", backdropFilter: "blur(16px)" }}>
                  <div className="px-4 py-4 border-b border-border/50 flex items-center justify-between">
                    <h2 className="font-display text-sm font-bold text-foreground">Divisions</h2>
                    <span className="font-body text-xs text-muted-foreground bg-surface px-2 py-0.5 rounded-full border border-border/50">
                      {divisions.length}
                    </span>
                  </div>
                  <div className="divide-y divide-border/30">
                    {divisions.map((d) => {
                      const isActive = activeDivision === d.slug;
                      const connected = hasFeeds(d.slug);
                      return (
                        <button
                          key={d.id}
                          onClick={() => { setActiveDivision(d.slug); setSaveError(null); setSyncResult(null); }}
                          className={`w-full flex items-center justify-between px-4 py-3.5 text-left transition-all group ${
                            isActive
                              ? "bg-blue/8 border-l-2 border-l-blue"
                              : "hover:bg-surface/60 border-l-2 border-l-transparent"
                          }`}
                        >
                          <span className={`font-body text-sm font-medium transition-colors ${isActive ? "text-blue" : "text-foreground/80 group-hover:text-foreground"}`}>
                            {d.shortName}
                          </span>
                          <span>
                            {savedSlugs.has(d.slug) ? (
                              <CheckCircle className="w-3.5 h-3.5 text-blue" />
                            ) : connected ? (
                              <span className="w-2 h-2 rounded-full bg-blue/60 inline-block" />
                            ) : (
                              <span className="w-2 h-2 rounded-full bg-border inline-block" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Feed editor */}
                <div className="lg:col-span-2 rounded-2xl border border-border/60 overflow-hidden" style={{ background: "hsl(222 18% 9% / 0.6)", backdropFilter: "blur(16px)" }}>
                  {/* Editor header */}
                  <div className="relative px-6 py-5 border-b border-border/50 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-10"
                      style={{ backgroundImage: `url(${active.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
                    <div className="relative flex items-center justify-between">
                      <div>
                        <span className="section-label text-[10px] mb-2 inline-flex">Division Feed</span>
                        <h2 className="font-display text-xl font-bold text-foreground mt-1">{active.name}</h2>
                        <p className="font-body text-xs text-muted-foreground mt-1 max-w-xs">{active.description.slice(0, 72)}…</p>
                      </div>
                      {savedSlugs.has(activeDivision) && (
                        <div className="flex items-center gap-1.5 text-blue font-body text-xs bg-blue/8 border border-blue/20 px-3 py-1.5 rounded-xl">
                          <CheckCircle className="w-3.5 h-3.5" />
                          Saved
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-6 space-y-5">
                    <Field
                      label="RSS Feed URL"
                      icon={<Rss className="w-3 h-3 text-orange-400" />}
                      hint="Apple Podcasts, Buzzsprout, Podbean, or any standard RSS 2.0 feed"
                    >
                      <input type="url" placeholder="https://feeds.example.com/division-podcast" value={config.rssUrl}
                        onChange={(e) => handleChange(activeDivision, "rssUrl", e.target.value)} className={inputCls} />
                    </Field>

                    <Field label="Spotify Show URL" icon={<Music2 className="w-3 h-3 text-blue" />}>
                      <input type="url" placeholder="https://open.spotify.com/show/XXXXXXXXXXXXXXXXXXXXXXXX" value={config.spotifyUrl}
                        onChange={(e) => handleChange(activeDivision, "spotifyUrl", e.target.value)} className={inputCls} />
                    </Field>

                    <Field label="Apple Podcasts URL" icon={<span className="text-primary text-xs">🎙</span>}>
                      <input type="url" placeholder="https://podcasts.apple.com/us/podcast/XXXXXXXXX" value={config.appleUrl}
                        onChange={(e) => handleChange(activeDivision, "appleUrl", e.target.value)} className={inputCls} />
                    </Field>

                    <Field label="YouTube Playlist URL" icon={<Youtube className="w-3 h-3 text-destructive" />}>
                      <input type="url" placeholder="https://www.youtube.com/playlist?list=XXXXXXXXXXXXXXXXXXXXXXXXXX" value={config.youtubeUrl}
                        onChange={(e) => handleChange(activeDivision, "youtubeUrl", e.target.value)} className={inputCls} />
                    </Field>

                    {/* Actions */}
                    <div className="flex gap-3 pt-1">
                      <button
                        onClick={() => handleSave(activeDivision)}
                        disabled={savingSlug === activeDivision}
                        className="flex-1 gradient-blue py-3.5 rounded-xl font-body text-sm font-semibold text-white hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-60 shadow-[0_0_16px_hsl(217_91%_60%_/_0.25)]"
                      >
                        {savingSlug === activeDivision ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                        {savingSlug === activeDivision ? "Saving…" : "Save Config"}
                      </button>
                      <button
                        onClick={() => handleSyncFeed(activeDivision)}
                        disabled={syncingSlug === activeDivision || !feedConfigs[activeDivision]?.rssUrl}
                        className="px-5 py-3.5 rounded-xl font-body text-sm font-semibold text-foreground border border-border/60 hover:border-blue/30 hover:bg-surface transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {syncingSlug === activeDivision ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                        {syncingSlug === activeDivision ? "Syncing…" : "Sync RSS"}
                      </button>
                    </div>

                    {saveError && (
                      <div className="flex items-start gap-2.5 bg-destructive/8 border border-destructive/25 p-3.5 rounded-xl">
                        <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                        <p className="font-body text-xs text-destructive">{saveError}</p>
                      </div>
                    )}
                    {syncResult && (
                      <div className={`flex items-start gap-2.5 p-3.5 rounded-xl border ${syncResult.startsWith("✓") ? "bg-blue/5 border-blue/20" : "bg-destructive/8 border-destructive/25"}`}>
                        {syncResult.startsWith("✓")
                          ? <CheckCircle className="w-4 h-4 text-blue shrink-0 mt-0.5" />
                          : <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />}
                        <p className={`font-body text-xs ${syncResult.startsWith("✓") ? "text-blue" : "text-destructive"}`}>{syncResult}</p>
                      </div>
                    )}

                    <div className="flex items-center gap-2.5 bg-blue/5 border border-blue/15 p-4 rounded-xl">
                      <div className="w-6 h-6 rounded-lg bg-blue/15 flex items-center justify-center shrink-0">
                        <Shield className="w-3 h-3 text-blue" />
                      </div>
                      <p className="font-body text-xs text-muted-foreground leading-relaxed">
                        <span className="text-blue font-semibold">Cloud connected.</span>{" "}
                        Feed configurations are persisted and survive page refreshes.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Change Password */}
              <div className="mt-6 rounded-2xl border border-border/60 overflow-hidden" style={{ background: "hsl(222 18% 9% / 0.6)", backdropFilter: "blur(16px)" }}>
                <button
                  onClick={() => { setShowPasswordSection((v) => !v); setPasswordError(null); setPasswordSuccess(false); }}
                  className="w-full flex items-center justify-between px-6 py-5 hover:bg-surface/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-blue/10 border border-blue/20 flex items-center justify-center">
                      <KeyRound className="w-3.5 h-3.5 text-blue" />
                    </div>
                    <span className="font-body text-sm font-semibold text-foreground">Change Password</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${showPasswordSection ? "rotate-90" : ""}`} />
                </button>

                {showPasswordSection && (
                  <div className="px-6 pb-6 space-y-4 border-t border-border/50 pt-6">
                    {[
                      { label: "Current Password", val: currentPassword, set: setCurrentPassword, show: showCurrent, toggle: () => setShowCurrent((v) => !v) },
                      { label: "New Password", val: newPassword, set: setNewPassword, show: showNew, toggle: () => setShowNew((v) => !v), hint: "Minimum 8 characters" },
                    ].map(({ label, val, set, show, toggle, hint }: { label: string; val: string; set: (v: string) => void; show: boolean; toggle: () => void; hint?: string }) => (
                      <div key={label}>
                        <label className="font-body text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2 block">{label}</label>
                        <div className="relative">
                          <input type={show ? "text" : "password"} value={val} onChange={(e) => set(e.target.value)}
                            placeholder={hint ?? `Enter ${label.toLowerCase()}`} className={`${inputCls} pr-11`} />
                          <button type="button" onClick={toggle}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1">
                            {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    ))}
                    <div>
                      <label className="font-body text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2 block">Confirm New Password</label>
                      <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Repeat new password" className={inputCls} />
                    </div>
                    {passwordError && (
                      <p className="font-body text-xs text-destructive flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5" /> {passwordError}
                      </p>
                    )}
                    {passwordSuccess && (
                      <p className="font-body text-xs text-blue flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5" /> Password updated successfully.
                      </p>
                    )}
                    <button
                      onClick={handleChangePassword}
                      disabled={passwordSaving || !currentPassword || !newPassword || !confirmPassword}
                      className="gradient-blue px-6 py-3 rounded-xl font-body text-sm font-semibold text-white hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50 shadow-[0_0_12px_hsl(217_91%_60%_/_0.2)]"
                    >
                      {passwordSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
                      {passwordSaving ? "Updating…" : "Update Password"}
                    </button>
                  </div>
                )}
              </div>

              {/* Feed Status Overview */}
              <div className="mt-6 rounded-2xl border border-border/60 overflow-hidden" style={{ background: "hsl(222 18% 9% / 0.6)", backdropFilter: "blur(16px)" }}>
                <div className="px-6 py-5 border-b border-border/50 flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-foreground">Feed Status Overview</h3>
                  <span className="font-body text-xs text-muted-foreground">
                    {divisions.filter((d) => hasFeeds(d.slug)).length}/{divisions.length} connected
                  </span>
                </div>
                <div className="p-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
                  {divisions.map((d) => {
                    const connected = hasFeeds(d.slug);
                    return (
                      <button
                        key={d.id}
                        onClick={() => { setActiveDivision(d.slug); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                        className={`p-3 rounded-xl text-left transition-all hover:-translate-y-0.5 border ${
                          connected
                            ? "border-blue/20 bg-blue/5 hover:border-blue/35"
                            : "border-border/40 hover:border-border/70"
                        }`}
                      >
                        <div className="flex items-center gap-1.5 mb-2">
                          {connected
                            ? <CheckCircle className="w-3 h-3 text-blue" />
                            : <span className="w-2.5 h-2.5 rounded-full bg-border/50 inline-block" />}
                        </div>
                        <div className="font-body text-xs font-semibold text-foreground truncate">{d.shortName}</div>
                        <div className={`font-body text-[10px] mt-0.5 ${connected ? "text-blue/70" : "text-muted-foreground/50"}`}>
                          {connected ? "Connected" : "No feed"}
                        </div>
                      </button>
                    );
                  })}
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
