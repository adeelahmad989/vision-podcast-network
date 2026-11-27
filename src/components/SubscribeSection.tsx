import { useState, useEffect } from "react";
import { Mail, CheckCircle, Loader2, Headphones } from "lucide-react";
import { divisions } from "@/data/divisions";
import { supabase } from "@/integrations/supabase/client";

interface DivisionConfig {
  slug: string;
  spotify_url: string | null;
  apple_url: string | null;
}

const SpotifyIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
  </svg>
);

const AppleIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/>
  </svg>
);

const SubscribeSection = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [configs, setConfigs] = useState<DivisionConfig[]>([]);

  useEffect(() => {
    supabase
      .from("division_feed_configs")
      .select("slug, spotify_url, apple_url")
      .then(({ data }) => {
        if (data) setConfigs(data);
      });
  }, []);

  const getConfig = (slug: string) => configs.find((c) => c.slug === slug);

  // Civils & Plumbing are merged into one combined row
  const CIVILS_PLUMBING_SLUGS = ["civils", "plumbing"];
  const civilsPlumbingRow = {
    id: "civils-plumbing",
    slug: "civils-plumbing",
    shortName: "Civils & Plumbing",
    description: "Earthmoving, excavation, plumbing services, and infrastructure.",
  };
  // Merged spotify/apple: pick first available across the two slugs
  const getCivilsPlumbingLinks = () => {
    for (const s of CIVILS_PLUMBING_SLUGS) {
      const cfg = configs.find((c) => c.slug === s);
      if (cfg?.spotify_url || cfg?.apple_url) return cfg;
    }
    return null;
  };

  const displayDivisions = divisions.filter((d) => !CIVILS_PLUMBING_SLUGS.includes(d.slug));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email: email.trim().toLowerCase() });
    if (error) {
      if (error.code === "23505") {
        setErrorMsg("You're already subscribed!");
        setStatus("error");
      } else {
        setErrorMsg("Something went wrong. Please try again.");
        setStatus("error");
      }
    } else {
      setStatus("success");
      setEmail("");
    }
  };

  return (
    <section id="subscribe" className="py-20 bg-navy-deep relative overflow-hidden">
      <div className="absolute inset-0 mesh-bg pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px divider-blue" />

      <div className="relative container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="section-label">Stay Connected</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4 tracking-tight">
            Subscribe to the{" "}
            <span className="bg-gradient-to-r from-blue to-violet bg-clip-text text-transparent">Network</span>
          </h2>
          <p className="font-body text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Get notified when new episodes drop across all 12 divisions. Industry intelligence — no spam.
          </p>
        </div>

        {/* Email signup */}
        <div className="max-w-lg mx-auto mb-14">
          {status === "success" ? (
            <div className="flex items-center justify-center gap-3 py-5 rounded-xl border border-blue/25 bg-blue/5">
              <CheckCircle className="w-5 h-5 text-blue" />
              <span className="font-body text-sm text-foreground">You're subscribed. Welcome to the network.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-0 rounded-xl overflow-hidden border border-border/60 focus-within:border-blue/40 transition-colors">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                name="email"
                autoComplete="email"
                aria-label="Email address"
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrorMsg(""); setStatus("idle"); }}
                placeholder="your@email.com"
                className="flex-1 h-14 bg-surface px-5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="gradient-blue h-14 px-6 font-body text-sm font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center gap-2 whitespace-nowrap"
              >
                {status === "loading" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <><Mail className="w-4 h-4" /> Subscribe</>
                )}
              </button>
            </form>
          )}
          {errorMsg && (
            <p className="font-body text-xs text-destructive mt-2 text-center">{errorMsg}</p>
          )}
        </div>

        {/* Division platform links */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-border/50" />
            <span className="flex items-center gap-2 font-body text-xs tracking-widest uppercase text-muted-foreground">
              <Headphones className="w-3.5 h-3.5" />
              Listen on your platform
            </span>
            <div className="h-px flex-1 bg-border/50" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {/* Civils & Plumbing combined row */}
            {(() => {
              const cfg = getCivilsPlumbingLinks();
              const spotifyUrl = cfg?.spotify_url || null;
              const appleUrl = cfg?.apple_url || null;
              const hasLinks = spotifyUrl || appleUrl;
              return (
                <div
                  key={civilsPlumbingRow.id}
                  className="flex items-center justify-between gap-4 p-4 rounded-xl border border-border/50 bg-surface hover:border-blue/20 hover:bg-surface-hover transition-all"
                >
                  <div className="min-w-0">
                    <div className="font-body text-sm font-semibold text-foreground truncate">{civilsPlumbingRow.shortName}</div>
                    <div className="font-body text-xs text-muted-foreground truncate mt-0.5">
                      {civilsPlumbingRow.description.slice(0, 42)}…
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {spotifyUrl ? (
                      <a href={spotifyUrl} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border/60 text-muted-foreground hover:border-blue/40 hover:text-blue transition-all font-body text-[10px] tracking-wide uppercase"
                        title="Spotify"><SpotifyIcon /><span>Spotify</span></a>
                    ) : null}
                    {appleUrl ? (
                      <a href={appleUrl} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border/60 text-muted-foreground hover:border-primary/40 hover:text-primary transition-all font-body text-[10px] tracking-wide uppercase"
                        title="Apple Podcasts"><AppleIcon /><span>Apple</span></a>
                    ) : null}
                    {!hasLinks && (
                      <span className="font-body text-[10px] tracking-wide uppercase text-muted-foreground/40 border border-border/30 px-2.5 py-1.5 rounded-lg">Soon</span>
                    )}
                  </div>
                </div>
              );
            })()}
            {/* All other divisions (excluding civils & plumbing) */}
            {displayDivisions.map((d) => {
              const cfg = getConfig(d.slug);
              const spotifyUrl = cfg?.spotify_url || null;
              const appleUrl = cfg?.apple_url || null;
              const hasLinks = spotifyUrl || appleUrl;
              return (
                <div
                  key={d.id}
                  className="flex items-center justify-between gap-4 p-4 rounded-xl border border-border/50 bg-surface hover:border-blue/20 hover:bg-surface-hover transition-all"
                >
                  <div className="min-w-0">
                    <div className="font-body text-sm font-semibold text-foreground truncate">{d.shortName}</div>
                    <div className="font-body text-xs text-muted-foreground truncate mt-0.5">
                      {d.description.slice(0, 42)}…
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {spotifyUrl ? (
                      <a href={spotifyUrl} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border/60 text-muted-foreground hover:border-blue/40 hover:text-blue transition-all font-body text-[10px] tracking-wide uppercase"
                        title="Spotify"><SpotifyIcon /><span>Spotify</span></a>
                    ) : null}
                    {appleUrl ? (
                      <a href={appleUrl} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border/60 text-muted-foreground hover:border-primary/40 hover:text-primary transition-all font-body text-[10px] tracking-wide uppercase"
                        title="Apple Podcasts"><AppleIcon /><span>Apple</span></a>
                    ) : null}
                    {!hasLinks && (
                      <span className="font-body text-[10px] tracking-wide uppercase text-muted-foreground/40 border border-border/30 px-2.5 py-1.5 rounded-lg">Soon</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubscribeSection;
