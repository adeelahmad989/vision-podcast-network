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
  const otherDivisions = divisions.filter((d) => d.slug !== slug).slice(0, 6);

  if (!division) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-foreground mb-4" style={{ fontSize: "32px", fontWeight: 600 }}>
            Division Not Found
          </h1>
          <Link to="/" className="btn-primary" style={{ fontSize: "13px" }}>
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
      <section style={{ background: "#1B365D", paddingTop: "112px", paddingBottom: "64px" }}>
        <div className="container mx-auto">

          {/* Breadcrumb */}
          <Link
            to="/#divisions"
            className="inline-flex items-center gap-2 font-body mb-10 transition-colors"
            style={{ fontSize: "13px", fontWeight: 500, color: "rgba(255,255,255,0.45)", textDecoration: "none" }}
            onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.75)")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Vision Podcast Network
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8">
              <p className="text-label mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>
                Independent Division Show
              </p>
              <h1
                className="font-display text-white mb-5"
                style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.025em" }}
              >
                {division.name}
              </h1>
              <p
                className="font-body mb-10"
                style={{ fontSize: "16px", lineHeight: "1.65", color: "rgba(255,255,255,0.6)", maxWidth: "580px" }}
              >
                {division.longDescription}
              </p>

              {/* Subscribe buttons */}
              <div className="flex flex-wrap gap-3">
                {division.spotifyUrl && (
                  <a href={division.spotifyUrl} target="_blank" rel="noopener noreferrer"
                    className="font-body text-white transition-colors"
                    style={{ fontSize: "14px", fontWeight: 500, padding: "10px 18px", border: "1px solid rgba(255,255,255,0.25)", borderRadius: "4px", textDecoration: "none" }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.55)")}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)")}
                  >Spotify</a>
                )}
                {division.appleUrl && (
                  <a href={division.appleUrl} target="_blank" rel="noopener noreferrer"
                    className="font-body text-white transition-colors"
                    style={{ fontSize: "14px", fontWeight: 500, padding: "10px 18px", border: "1px solid rgba(255,255,255,0.25)", borderRadius: "4px", textDecoration: "none" }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.55)")}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)")}
                  >Apple Podcasts</a>
                )}
                {division.youtubeUrl && (
                  <a href={division.youtubeUrl} target="_blank" rel="noopener noreferrer"
                    className="font-body text-white transition-colors"
                    style={{ fontSize: "14px", fontWeight: 500, padding: "10px 18px", border: "1px solid rgba(255,255,255,0.25)", borderRadius: "4px", textDecoration: "none" }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.55)")}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)")}
                  >YouTube</a>
                )}
                {!division.spotifyUrl && !division.appleUrl && !division.youtubeUrl && (
                  <span className="font-body" style={{ fontSize: "14px", color: "rgba(255,255,255,0.35)", padding: "10px 18px", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "4px" }}>
                    Feed not yet connected —{" "}
                    <Link to="/admin" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "underline" }}>
                      Add in Admin
                    </Link>
                  </span>
                )}
              </div>
            </div>

            {/* Info panel */}
            <div className="lg:col-span-4">
              <div style={{ border: "1px solid rgba(255,255,255,0.15)", padding: "24px", borderRadius: "4px" }}>
                <p className="text-label mb-4" style={{ color: "rgba(255,255,255,0.35)" }}>Division Info</p>
                {[
                  { label: "Network",  value: "Vision Podcast Network", highlight: false },
                  { label: "Platform", value: "VIGS",                    highlight: true  },
                  { label: "Episodes", value: `${episodes.length} published`, highlight: false },
                  { label: "Status",   value: "Active",                  highlight: false },
                ].map((item, i, arr) => (
                  <div
                    key={item.label}
                    className="flex justify-between items-center py-3 font-body"
                    style={{ borderBottom: i < arr.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none" }}
                  >
                    <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)" }}>{item.label}</span>
                    <span style={{ fontSize: "14px", fontWeight: 500, color: item.highlight ? "#93c5fd" : "white" }}>
                      {item.value}
                    </span>
                  </div>
                ))}
                {division.rssUrl && (
                  <a
                    href={division.rssUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 mt-4 font-body transition-colors"
                    style={{ fontSize: "13px", color: "rgba(255,255,255,0.3)", textDecoration: "none" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.3)")}
                  >
                    <Rss className="w-3.5 h-3.5" />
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
      <section className="bg-background" style={{ paddingTop: "80px", paddingBottom: "80px" }}>
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            {/* Main content */}
            <div className="lg:col-span-8">
              <div style={{ borderTop: "2px solid #111111", paddingTop: "20px", marginBottom: "32px" }}>
                <h2
                  className="font-display text-foreground"
                  style={{ fontSize: "24px", fontWeight: 600, letterSpacing: "-0.015em" }}
                >
                  Episode Library
                </h2>
              </div>

              {episodes.length > 0 ? (
                episodes.map((ep) => (
                  <EpisodeRow key={ep.id} episode={ep} showDivisionTag={false} />
                ))
              ) : (
                <div
                  className="text-center"
                  style={{ padding: "80px 24px", border: "1px dashed hsl(var(--border))", borderRadius: "4px" }}
                >
                  <Rss className="w-8 h-8 mx-auto mb-4" style={{ color: "hsl(var(--border))" }} />
                  <h3
                    className="font-display text-foreground mb-2"
                    style={{ fontSize: "20px", fontWeight: 600 }}
                  >
                    No Episodes Published
                  </h3>
                  <p
                    className="font-body text-muted-foreground mb-6 mx-auto"
                    style={{ fontSize: "14px", maxWidth: "360px", lineHeight: "1.55" }}
                  >
                    Connect an RSS feed, Spotify feed, or YouTube playlist to auto-sync episodes.
                  </p>
                  <Link to="/admin" className="btn-primary" style={{ fontSize: "13px" }}>
                    Connect Feed
                  </Link>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div style={{ border: "1px solid hsl(var(--border))", padding: "24px", background: "hsl(var(--surface))" }}>
                <p className="text-label text-muted-foreground mb-4">About This Show</p>
                <p className="font-body text-muted-foreground" style={{ fontSize: "14px", lineHeight: "1.6" }}>
                  {division.description}
                </p>
              </div>

              <div style={{ border: "1px solid hsl(var(--border))", padding: "24px", background: "hsl(var(--surface))" }}>
                <p className="text-label text-muted-foreground mb-4">Other Divisions</p>
                <ul>
                  {otherDivisions.map((d) => (
                    <li key={d.id} style={{ borderBottom: "1px solid hsl(var(--border))" }}>
                      <Link
                        to={`/divisions/${d.slug}`}
                        className="flex items-center justify-between font-body text-foreground hover:text-ink transition-colors group py-2.5"
                        style={{ fontSize: "14px" }}
                      >
                        {d.shortName}
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/#divisions"
                  className="flex items-center gap-2 text-ink font-body mt-4 transition-colors hover:text-ink-light"
                  style={{ fontSize: "13px", fontWeight: 500 }}
                >
                  View All 12 Divisions
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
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
