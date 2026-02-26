import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Rss, ExternalLink } from "lucide-react";
import { getDivisionBySlug, getEpisodesByDivision, divisions } from "@/data/divisions";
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
          <Link to="/" className="text-ink hover:text-ink-light font-body text-sm">
            Return to Network
          </Link>
        </div>
      </div>
    );
  }

  const otherDivisions = divisions.filter((d) => d.slug !== slug).slice(0, 5);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ─── DIVISION HERO ─────────────────────────────────────── */}
      <section className="pt-28 pb-0 bg-charcoal text-white">
        {/* Top accent rule */}
        <div className="h-[2px] bg-ink" />

        <div className="container mx-auto px-6 pt-12 pb-12">
          {/* Breadcrumb */}
          <Link
            to="/#divisions"
            className="inline-flex items-center gap-2 label-overline text-white/40 hover:text-white/70 transition-colors mb-10"
          >
            <ArrowLeft className="w-3 h-3" />
            Vision Podcast Network
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8">
              {/* Overline */}
              <p className="label-overline text-ink-light mb-5">Independent Division Show</p>

              {/* Division name */}
              <h1
                className="font-display font-bold text-white leading-tight mb-6"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
              >
                {division.name}
              </h1>

              <p className="font-body text-base text-white/60 leading-relaxed max-w-2xl mb-10">
                {division.longDescription}
              </p>

              {/* Subscribe buttons */}
              <div className="flex flex-wrap gap-3">
                {division.spotifyUrl ? (
                  <a
                    href={division.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/20 hover:border-ink px-5 py-2.5 font-body text-sm text-white hover:text-ink transition-all"
                  >
                    Spotify
                  </a>
                ) : null}
                {division.appleUrl ? (
                  <a
                    href={division.appleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/20 hover:border-ink px-5 py-2.5 font-body text-sm text-white hover:text-ink transition-all"
                  >
                    Apple Podcasts
                  </a>
                ) : null}
                {division.youtubeUrl ? (
                  <a
                    href={division.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/20 hover:border-ink px-5 py-2.5 font-body text-sm text-white hover:text-ink transition-all"
                  >
                    YouTube
                  </a>
                ) : null}
                {!division.spotifyUrl && !division.appleUrl && !division.youtubeUrl && (
                  <span className="inline-flex items-center gap-2 border border-white/10 px-5 py-2.5 font-body text-sm text-white/40">
                    <Rss className="w-3.5 h-3.5" />
                    Feed not yet connected —{" "}
                    <Link to="/admin" className="text-ink-light hover:text-white underline">
                      Add in Admin
                    </Link>
                  </span>
                )}
              </div>
            </div>

            {/* Division info panel */}
            <div className="lg:col-span-4">
              <div className="border border-white/10 p-6">
                <p className="label-overline text-white/30 mb-5">Division Info</p>
                <div className="space-y-0">
                  {[
                    { label: "Network", value: "Vision Podcast Network" },
                    { label: "Platform", value: "VIGS" },
                    { label: "Episodes", value: `${episodes.length} published` },
                    { label: "Status", value: "Active" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex justify-between items-center py-3 border-b border-white/10 last:border-0"
                    >
                      <span className="font-body text-sm text-white/40">{item.label}</span>
                      <span className={`font-body text-sm font-medium ${item.label === "Platform" ? "text-ink-light" : "text-white"}`}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
                {division.rssUrl && (
                  <a
                    href={division.rssUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex items-center gap-2 font-body text-xs text-white/30 hover:text-white/60 transition-colors"
                  >
                    <Rss className="w-3 h-3" />
                    RSS Feed
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── EPISODE LIBRARY ────────────────────────────────────── */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main content */}
            <div className="lg:col-span-8">
              <div className="border-t-2 border-foreground pt-6 mb-10">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Episode Library
                </h2>
              </div>

              {episodes.length > 0 ? (
                <div>
                  {episodes.map((ep) => (
                    <EpisodeRow key={ep.id} episode={ep} showDivisionTag={false} />
                  ))}
                </div>
              ) : (
                <div className="border border-dashed border-border p-16 text-center">
                  <Rss className="w-8 h-8 text-muted-foreground/20 mx-auto mb-4" />
                  <h3 className="font-display text-xl text-foreground mb-2">No Episodes Published</h3>
                  <p className="font-body text-sm text-muted-foreground mb-6 max-w-sm mx-auto">
                    Connect an RSS feed, Spotify feed, or YouTube playlist to auto-sync episodes for this division.
                  </p>
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 font-body text-[11px] tracking-[0.12em] uppercase font-semibold hover:bg-charcoal-mid transition-colors"
                  >
                    Connect Feed
                  </Link>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              {/* About this show */}
              <div className="bg-surface border border-border p-6">
                <p className="label-overline text-muted-foreground mb-4">About This Show</p>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {division.description}
                </p>
              </div>

              {/* Other divisions */}
              <div className="bg-surface border border-border p-6">
                <p className="label-overline text-muted-foreground mb-5">Other Divisions</p>
                <ul className="space-y-1">
                  {otherDivisions.map((d) => (
                    <li key={d.id}>
                      <Link
                        to={`/divisions/${d.slug}`}
                        className="flex items-center justify-between font-body text-sm text-foreground hover:text-ink transition-colors py-2 border-b border-border last:border-0 group"
                      >
                        {d.shortName}
                        <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </li>
                  ))}
                  <li className="pt-2">
                    <Link
                      to="/#divisions"
                      className="label-overline text-ink hover:text-ink-light transition-colors flex items-center gap-2"
                    >
                      View All 12 Divisions
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DivisionPage;
