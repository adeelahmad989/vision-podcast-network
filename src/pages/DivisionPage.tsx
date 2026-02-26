import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Rss, ExternalLink, Headphones } from "lucide-react";
import { getDivisionBySlug, getEpisodesByDivision } from "@/data/divisions";
import EpisodeRow from "@/components/EpisodeRow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const DivisionPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const division = getDivisionBySlug(slug ?? "");
  const episodes = getEpisodesByDivision(slug ?? "");

  if (!division) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl text-foreground mb-4">Division Not Found</h1>
          <Link to="/" className="text-gold hover:text-gold-light font-body text-sm">
            Return to Network
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ─── DIVISION HERO ─────────────────────────────────────── */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-20 bg-navy border-b border-border">
        <div className="container mx-auto px-6">
          <Link
            to="/#divisions"
            className="inline-flex items-center gap-2 font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors mb-10"
          >
            <ArrowLeft className="w-3 h-3" />
            Vision Podcast Network
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              {/* Tag */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 border border-gold/40 flex items-center justify-center">
                  <Headphones className="w-4 h-4 text-gold" />
                </div>
                <span className="font-body text-xs tracking-[0.25em] uppercase text-gold">
                  Independent Division Show
                </span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                {division.name}
              </h1>

              <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
                {division.longDescription}
              </p>

              {/* Subscribe buttons */}
              <div className="flex flex-wrap gap-3">
                {division.spotifyUrl && (
                  <a
                    href={division.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-border bg-surface hover:border-green-500/50 hover:text-green-400 px-5 py-2.5 font-body text-sm font-semibold text-foreground transition-all"
                  >
                    <span>🎵</span> Spotify
                  </a>
                )}
                {division.appleUrl && (
                  <a
                    href={division.appleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-border bg-surface hover:border-purple-500/50 hover:text-purple-400 px-5 py-2.5 font-body text-sm font-semibold text-foreground transition-all"
                  >
                    <span>🎙</span> Apple Podcasts
                  </a>
                )}
                {division.youtubeUrl && (
                  <a
                    href={division.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-border bg-surface hover:border-red-500/50 hover:text-red-400 px-5 py-2.5 font-body text-sm font-semibold text-foreground transition-all"
                  >
                    <span>▶</span> YouTube
                  </a>
                )}
                {!division.spotifyUrl && !division.appleUrl && !division.youtubeUrl && (
                  <span className="inline-flex items-center gap-2 border border-border/50 px-5 py-2.5 font-body text-sm text-muted-foreground">
                    <Rss className="w-4 h-4" />
                    Feed not connected — <Link to="/admin" className="text-gold hover:text-gold-light underline">Add feed</Link>
                  </span>
                )}
              </div>
            </div>

            {/* Info panel */}
            <div className="bg-surface border border-border p-8">
              <h3 className="font-body text-xs tracking-[0.25em] uppercase text-muted-foreground mb-6">
                Division Info
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-border">
                  <span className="font-body text-sm text-muted-foreground">Network</span>
                  <span className="font-body text-sm text-foreground font-medium">Vision Podcast Network</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-border">
                  <span className="font-body text-sm text-muted-foreground">Platform</span>
                  <span className="font-body text-sm text-gold font-medium">VIGS</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-border">
                  <span className="font-body text-sm text-muted-foreground">Episodes</span>
                  <span className="font-body text-sm text-foreground font-medium">{episodes.length} published</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="font-body text-sm text-muted-foreground">Status</span>
                  <span className="font-body text-xs tracking-widest uppercase text-green-400 border border-green-500/30 px-2 py-0.5">
                    Active
                  </span>
                </div>
              </div>

              {division.rssUrl && (
                <a
                  href={division.rssUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center gap-2 font-body text-xs text-muted-foreground hover:text-gold transition-colors"
                >
                  <Rss className="w-3 h-3" />
                  RSS Feed
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── EPISODES ──────────────────────────────────────────── */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-8 bg-gold/60" />
            <h2 className="font-display text-2xl font-bold text-foreground">
              Episodes
            </h2>
          </div>

          {episodes.length > 0 ? (
            <div className="space-y-px">
              {episodes.map((ep) => (
                <EpisodeRow key={ep.id} episode={ep} showDivisionTag={false} />
              ))}
            </div>
          ) : (
            <div className="bg-surface border border-border border-dashed p-8 md:p-16 text-center">
              <Rss className="w-10 h-10 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="font-display text-xl text-foreground mb-2">No Episodes Yet</h3>
              <p className="font-body text-sm text-muted-foreground mb-6">
                Connect an RSS feed, Spotify feed, or YouTube playlist in the admin panel to auto-sync episodes.
              </p>
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 gradient-gold px-6 py-3 font-body text-xs tracking-widest uppercase font-semibold text-primary-foreground"
              >
                Connect Feed
                <Rss className="w-3 h-3" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ─── OTHER DIVISIONS ───────────────────────────────────── */}
      <section className="py-12 bg-navy border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <p className="font-body text-sm text-muted-foreground mb-6">
            Explore more division shows in the network
          </p>
          <Link
            to="/#divisions"
            className="inline-flex items-center gap-2 border border-gold/40 hover:border-gold text-gold hover:text-gold-light px-6 py-3 font-body text-xs tracking-widest uppercase transition-all"
          >
            <ArrowLeft className="w-3 h-3" />
            All Divisions
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DivisionPage;
