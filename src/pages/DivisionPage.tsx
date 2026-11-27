import { useState, useEffect, useContext } from "react";
import { useParallax } from "@/hooks/use-parallax";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft, Rss, ExternalLink, Headphones,
  RefreshCw, CheckCircle, AlertCircle, Play,
  Radio, ChevronRight, Calendar, Clock,
} from "lucide-react";
import { getDivisionBySlug, divisions } from "@/data/divisions";
import DbEpisodeRow from "@/components/DbEpisodeRow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEpisodes } from "@/hooks/use-episodes";
import { useInView } from "@/hooks/use-in-view";
import { supabase } from "@/integrations/supabase/client";
import { PrerenderContext } from "@/context/PrerenderContext";

/* ── SVG icons ───────────────────────────────────────────── */
const SpotifyIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
  </svg>
);

const AppleIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
  </svg>
);

const YouTubeIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
  </svg>
);

/* ── Reveal animation wrapper ────────────────────────────── */
const Reveal = ({
  children, className = "", delay = 0, inView,
}: {
  children: React.ReactNode; className?: string; delay?: number; inView: boolean;
}) => (
  <div
    className={className}
    style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
    }}
  >
    {children}
  </div>
);

const DivisionPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const division = getDivisionBySlug(slug ?? "");
  const snapshot = useContext(PrerenderContext);
  const { episodes, loading, refetch } = useEpisodes(slug);
  const [syncing, setSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedConfig, setFeedConfig] = useState<{
    rss_url?: string | null;
    spotify_url?: string | null;
    apple_url?: string | null;
    youtube_url?: string | null;
  } | null>(snapshot?.feeds.find((feed) => feed.slug === slug) ?? null);

  useEffect(() => {
    if (!slug) return;
    supabase
      .from("division_feed_configs")
      .select("rss_url,spotify_url,apple_url,youtube_url")
      .eq("slug", slug)
      .maybeSingle()
      .then(({ data }) => { if (data) setFeedConfig(data); });
  }, [slug]);

  // IntersectionObserver refs
  const { ref: heroRef, inView: heroInView } = useInView(0.1);
  const { ref: statsRef, inView: statsInView } = useInView(0.2);
  const { ref: episodesHeaderRef, inView: episodesHeaderInView } = useInView(0.2);
  const { ref: episodesRef, inView: episodesInView } = useInView(0.05);
  const { ref: otherRef, inView: otherInView } = useInView(0.15);

  const parallax = useParallax(0.4);

  const handleSync = async () => {
    setSyncing(true);
    setSyncStatus("idle");
    try {
      const { data, error } = await supabase.functions.invoke("parse-rss", { body: { slug } });
      if (error || !data?.success) {
        setSyncStatus("error");
      } else {
        setSyncStatus("success");
        window.location.reload();
      }
    } catch {
      setSyncStatus("error");
    } finally {
      setSyncing(false);
      setTimeout(() => setSyncStatus("idle"), 4000);
    }
  };

  if (!division) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl gradient-blue flex items-center justify-center mx-auto mb-6 shadow-[0_0_32px_hsl(217_91%_60%_/_0.3)]">
            <Radio className="w-7 h-7 text-white" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-3">Division Not Found</h1>
          <p className="font-body text-muted-foreground mb-6">This division doesn't exist in the network.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 gradient-blue px-6 py-3 rounded-xl font-body text-sm font-semibold text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Network
          </Link>
        </div>
      </div>
    );
  }

  const spotifyUrl = feedConfig?.spotify_url || division.spotifyUrl;
  const appleUrl   = feedConfig?.apple_url   || division.appleUrl;
  const youtubeUrl = feedConfig?.youtube_url  || division.youtubeUrl;
  const rssUrl     = feedConfig?.rss_url      || division.rssUrl;
  const hasFeed    = rssUrl || spotifyUrl || appleUrl || youtubeUrl;

  const platformButtons = [
    spotifyUrl && {
      href: spotifyUrl, icon: <SpotifyIcon />, label: "Spotify",
      className: "hover:border-blue/40 hover:text-blue hover:bg-blue/5",
    },
    appleUrl && {
      href: appleUrl, icon: <AppleIcon />, label: "Apple Podcasts",
      className: "hover:border-primary/40 hover:text-primary hover:bg-primary/5",
    },
    youtubeUrl && {
      href: youtubeUrl, icon: <YouTubeIcon />, label: "YouTube",
      className: "hover:border-destructive/40 hover:text-destructive hover:bg-destructive/5",
    },
  ].filter(Boolean) as { href: string; icon: React.ReactNode; label: string; className: string }[];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <main>

      {/* ─── CINEMATIC HERO ──────────────────────────────────────── */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{
            backgroundImage: `url(${division.image})`,
            transform: `scale(1.1) translateY(${parallax}px)`,
            willChange: "transform",
          }}
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-[hsl(180_15%_5%_/_0.6)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-[hsl(180_15%_5%_/_0.5)] to-transparent" />
        <div className="absolute inset-0 mesh-bg pointer-events-none" />
        {/* Ambient glow */}
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] rounded-full bg-blue/8 blur-[100px] pointer-events-none" />

        <div className="relative z-10 container mx-auto px-6 pb-16 pt-32 w-full" ref={heroRef}>
          {/* Breadcrumb */}
          <Reveal inView={heroInView} delay={0}>
            <Link
              to="/#divisions"
              className="inline-flex items-center gap-2 font-body text-xs font-medium text-muted-foreground hover:text-foreground transition-colors mb-8 group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              Vision Podcast Network
            </Link>
          </Reveal>

          <div className="max-w-3xl">
            {/* Division badge */}
            <Reveal inView={heroInView} delay={80}>
              <span className="section-label mb-5 inline-flex">
                <Headphones className="w-3 h-3" />
                Independent Division Show
              </span>
            </Reveal>

            {/* Title */}
            <Reveal inView={heroInView} delay={160}>
              <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold text-foreground leading-tight tracking-tight mb-5">
                {division.name}
              </h1>
            </Reveal>

            {/* Description */}
            <Reveal inView={heroInView} delay={240}>
              <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-2xl">
                {division.longDescription}
              </p>
            </Reveal>

            {/* Platform subscribe buttons */}
            <Reveal inView={heroInView} delay={320}>
              <div className="flex flex-wrap gap-3">
                {platformButtons.map(({ href, icon, label, className }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-body text-sm font-semibold text-foreground border border-border/60 bg-surface/60 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 ${className}`}
                  >
                    {icon}
                    {label}
                  </a>
                ))}
                {rssUrl && (
                  <a
                    href={rssUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-body text-sm font-semibold text-muted-foreground border border-border/50 bg-surface/40 backdrop-blur-sm hover:border-blue/40 hover:text-blue transition-all hover:-translate-y-0.5"
                  >
                    <Rss className="w-4 h-4" />
                    RSS Feed
                  </a>
                )}
                {!hasFeed && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-body text-sm font-medium text-muted-foreground border border-dashed border-border/50 hover:border-blue/30 transition-all"
                  >
                    <Rss className="w-4 h-4" />
                    Connect Feed
                  </Link>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ───────────────────────────────────────────── */}
      <section className="border-y border-border/50 bg-surface/40" ref={statsRef}>
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-stretch divide-x divide-border/50">
            {[
              {
                label: "Network",
                value: "Vision Podcast",
                delay: 0,
              },
              {
                label: "Platform",
                value: "VIGS",
                highlight: true,
                delay: 80,
              },
              {
                label: "Episodes",
                value: loading ? "…" : `${episodes.length} published`,
                delay: 160,
              },
              {
                label: "Status",
                value: "Active",
                badge: true,
                delay: 240,
              },
            ].map(({ label, value, highlight, badge, delay }) => (
              <div
                key={label}
                style={{
                  opacity: statsInView ? 1 : 0,
                  transform: statsInView ? "translateY(0)" : "translateY(16px)",
                  transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
                }}
                className="flex-1 min-w-[140px] py-5 px-6"
              >
                <div className="font-body text-xs text-muted-foreground tracking-widest uppercase mb-1.5">{label}</div>
                {badge ? (
                  <span className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    {value}
                  </span>
                ) : (
                  <div className={`font-display text-base font-bold ${highlight ? "text-blue" : "text-foreground"}`}>
                    {value}
                  </div>
                )}
              </div>
            ))}
            {rssUrl && (
              <div
                style={{
                  opacity: statsInView ? 1 : 0,
                  transition: "opacity 0.5s ease 320ms",
                }}
                className="flex items-center px-6 py-5"
              >
                <a
                  href={rssUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-body text-xs text-muted-foreground hover:text-blue transition-colors"
                >
                  <Rss className="w-3.5 h-3.5" />
                  RSS
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─── EPISODES ──────────────────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          {/* Section header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10" ref={episodesHeaderRef}>
            <Reveal inView={episodesHeaderInView} delay={0}>
              <div className="flex items-center gap-4">
                <span className="section-label">
                  <Play className="w-3 h-3" />
                  All Episodes
                </span>
                {episodes.length > 0 && (
                  <span className="font-body text-sm font-semibold text-muted-foreground">
                    {episodes.length} published
                  </span>
                )}
              </div>
            </Reveal>

            {rssUrl && (
              <Reveal inView={episodesHeaderInView} delay={100}>
                <button
                  onClick={handleSync}
                  disabled={syncing}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-body text-sm font-medium border transition-all disabled:opacity-60 ${
                    syncStatus === "success"
                      ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/5"
                      : syncStatus === "error"
                      ? "border-destructive/40 text-destructive bg-destructive/5"
                      : "border-border/60 text-muted-foreground hover:border-blue/40 hover:text-foreground"
                  }`}
                >
                  {syncStatus === "success" ? (
                    <CheckCircle className="w-3.5 h-3.5" />
                  ) : syncStatus === "error" ? (
                    <AlertCircle className="w-3.5 h-3.5" />
                  ) : (
                    <RefreshCw className={`w-3.5 h-3.5 ${syncing ? "animate-spin" : ""}`} />
                  )}
                  {syncing ? "Syncing…" : syncStatus === "success" ? "Synced!" : syncStatus === "error" ? "Failed" : "Sync Feed"}
                </button>
              </Reveal>
            )}
          </div>

          {/* Episode list */}
          <div ref={episodesRef}>
            {loading ? (
              <div className="space-y-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-24 bg-surface rounded-xl border border-border animate-pulse" />
                ))}
              </div>
            ) : episodes.length > 0 ? (
              <div className="space-y-2">
                {episodes.map((ep, i) => (
                  <div
                    key={ep.id}
                    style={{
                      opacity: episodesInView ? 1 : 0,
                      transform: episodesInView ? "translateY(0)" : "translateY(20px)",
                      transition: `opacity 0.5s ease ${Math.min(i, 6) * 60}ms, transform 0.5s ease ${Math.min(i, 6) * 60}ms`,
                    }}
                  >
                    <DbEpisodeRow episode={ep} showDivisionTag={false} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border/50 bg-surface/30 p-12 md:p-20 text-center">
                <div className="w-16 h-16 rounded-2xl bg-surface border border-border/50 flex items-center justify-center mx-auto mb-5">
                  <Rss className="w-7 h-7 text-muted-foreground/30" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">No Episodes Yet</h3>
                <p className="font-body text-sm text-muted-foreground mb-8 max-w-sm mx-auto">
                  {rssUrl
                    ? "Click \"Sync Feed\" above to import episodes from the connected RSS feed."
                    : "Connect an RSS feed in the admin panel to auto-sync episodes for this division."}
                </p>
                {!rssUrl && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-2 gradient-blue px-6 py-3 rounded-xl font-body text-sm font-semibold text-white shadow-[0_0_16px_hsl(217_91%_60%_/_0.25)]"
                  >
                    Connect Feed
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─── OTHER DIVISIONS ─────────────────────────────────────── */}
      <section className="py-16 bg-surface/30 border-t border-border/50" ref={otherRef}>
        <div className="container mx-auto px-6">
          <Reveal inView={otherInView} delay={0}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="section-label">More Shows</span>
                <h3 className="font-display text-xl font-bold text-foreground mt-3">
                  Explore the Network
                </h3>
              </div>
              <Link
                to="/#divisions"
                className="hidden sm:inline-flex items-center gap-2 font-body text-sm font-medium text-muted-foreground hover:text-foreground transition-colors border border-border/50 hover:border-blue/30 px-5 py-2.5 rounded-xl hover:bg-surface"
              >
                View All
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {divisions
              .filter((d) => d.slug !== slug)
              .slice(0, 6)
              .map((d, i) => (
                <div
                  key={d.id}
                  style={{
                    opacity: otherInView ? 1 : 0,
                    transform: otherInView ? "translateY(0)" : "translateY(20px)",
                    transition: `opacity 0.5s ease ${i * 60}ms, transform 0.5s ease ${i * 60}ms`,
                  }}
                >
                  <Link
                    to={`/divisions/${d.slug}`}
                    className="group relative overflow-hidden rounded-xl h-28 flex items-end p-3 block"
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundImage: `url(${d.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent rounded-xl" />
                    <div className="absolute inset-0 bg-blue/0 group-hover:bg-blue/10 transition-colors rounded-xl" />
                    <span className="relative z-10 font-display text-xs font-bold text-foreground group-hover:text-blue transition-colors leading-tight">
                      {d.shortName}
                    </span>
                  </Link>
                </div>
              ))}
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
};

export default DivisionPage;
