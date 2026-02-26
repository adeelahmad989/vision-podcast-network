import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { divisions, mockEpisodes } from "@/data/divisions";
import DivisionCard from "@/components/DivisionCard";
import EpisodeRow from "@/components/EpisodeRow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Index = () => {
  const [episodeFilter, setEpisodeFilter] = useState<string>("all");

  const filteredEpisodes =
    episodeFilter === "all"
      ? mockEpisodes
      : mockEpisodes.filter((e) => e.divisionSlug === episodeFilter);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ─── HERO ──────────────────────────────────────────────── */}
      {/* Height: 70vh, text left-aligned, max 700px wide */}
      <section
        className="relative flex items-end overflow-hidden"
        style={{ minHeight: "70vh", paddingBottom: "80px", paddingTop: "72px" }}
      >
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        {/* Dark overlay — no gradient, flat overlay */}
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(10, 18, 30, 0.82)" }} />

        <div className="container mx-auto relative z-10">
          <div style={{ maxWidth: "700px" }}>

            {/* Overline */}
            <p className="text-label mb-6" style={{ color: "rgba(255,255,255,0.55)" }}>
              Powered by Vision Infrastructure Group Services
            </p>

            {/* Hero title — 64px, weight 600, left-aligned */}
            <h1
              className="font-display text-white mb-5"
              style={{ fontSize: "clamp(40px, 6vw, 64px)", fontWeight: 600, lineHeight: 1.05, letterSpacing: "-0.03em" }}
            >
              Vision Podcast<br />Network
            </h1>

            {/* Subtitle */}
            <p
              className="font-body mb-10"
              style={{ fontSize: "18px", lineHeight: "1.55", color: "rgba(255,255,255,0.6)", maxWidth: "560px" }}
            >
              Industry conversations across 12 independent infrastructure divisions.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a href="#divisions" className="btn-primary" style={{ fontSize: "14px" }}>
                Explore Divisions
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              <a
                href="#about"
                className="font-body"
                style={{ fontSize: "14px", fontWeight: 500, color: "rgba(255,255,255,0.55)", textDecoration: "none" }}
                onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.85)")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
              >
                About the Network
              </a>
            </div>
          </div>

          {/* Stats — bottom-right, desktop only */}
          <div className="hidden lg:flex absolute right-0 bottom-0 gap-10">
            {[
              { value: "12",         label: "Independent Divisions" },
              { value: "Multi-Show", label: "Network Architecture"  },
            ].map((s) => (
              <div key={s.label} className="text-right">
                <div
                  className="font-display text-white"
                  style={{ fontSize: "28px", fontWeight: 600, letterSpacing: "-0.02em" }}
                >
                  {s.value}
                </div>
                <div className="text-label" style={{ color: "rgba(255,255,255,0.4)", marginTop: "2px" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DIVISIONS GRID ─────────────────────────────────────── */}
      <section id="divisions" className="bg-background" style={{ paddingTop: "80px", paddingBottom: "80px" }}>
        <div className="container mx-auto">

          {/* Section header */}
          <div style={{ borderTop: "2px solid #111111", paddingTop: "24px", marginBottom: "40px" }}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-label text-ink mb-3">Division Network</p>
                <h2
                  className="font-display text-foreground"
                  style={{ fontSize: "clamp(28px, 4vw, 36px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.1 }}
                >
                  12 Independent Podcast Authorities
                </h2>
              </div>
              <p
                className="font-body text-muted-foreground"
                style={{ fontSize: "15px", lineHeight: "1.55", maxWidth: "400px" }}
              >
                Each division operates as its own independent podcast channel — a specialised voice of authority within its infrastructure discipline.
              </p>
            </div>
          </div>

          {/* 4-col desktop, 2-col tablet, 1-col mobile grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {divisions.map((division, index) => (
              <DivisionCard key={division.id} division={division} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── LATEST EPISODES ────────────────────────────────────── */}
      <section
        id="episodes"
        className="bg-surface"
        style={{ paddingTop: "80px", paddingBottom: "80px", borderTop: "1px solid hsl(var(--border))", borderBottom: "1px solid hsl(var(--border))" }}
      >
        <div className="container mx-auto">

          {/* Section header */}
          <div style={{ borderTop: "2px solid #111111", paddingTop: "24px", marginBottom: "40px" }}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div>
                <p className="text-label text-ink mb-3">Network Feed</p>
                <h2
                  className="font-display text-foreground"
                  style={{ fontSize: "clamp(28px, 4vw, 36px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.1 }}
                >
                  Latest Across the Network
                </h2>
              </div>

              {/* Division filters */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setEpisodeFilter("all")}
                  className="font-body transition-colors"
                  style={{
                    fontSize: "13px", fontWeight: 500, padding: "7px 14px",
                    border: "1px solid",
                    borderColor: episodeFilter === "all" ? "#1B365D" : "hsl(var(--border))",
                    background: episodeFilter === "all" ? "#1B365D" : "transparent",
                    color: episodeFilter === "all" ? "white" : "hsl(var(--muted-foreground))",
                    borderRadius: "4px", cursor: "pointer",
                  }}
                >
                  All
                </button>
                {divisions.slice(0, 6).map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setEpisodeFilter(d.slug)}
                    className="font-body transition-colors"
                    style={{
                      fontSize: "13px", fontWeight: 500, padding: "7px 14px",
                      border: "1px solid",
                      borderColor: episodeFilter === d.slug ? "#1B365D" : "hsl(var(--border))",
                      background: episodeFilter === d.slug ? "#1B365D" : "transparent",
                      color: episodeFilter === d.slug ? "white" : "hsl(var(--muted-foreground))",
                      borderRadius: "4px", cursor: "pointer",
                    }}
                  >
                    {d.shortName}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Episodes — editorial list */}
            <div className="lg:col-span-2">
              {filteredEpisodes.length > 0 ? (
                filteredEpisodes.map((ep) => (
                  <EpisodeRow key={ep.id} episode={ep} showDivisionTag />
                ))
              ) : (
                <div
                  className="text-center font-body text-muted-foreground"
                  style={{ padding: "64px 24px", border: "1px solid hsl(var(--border))", fontSize: "14px" }}
                >
                  No episodes yet for this division.
                </div>
              )}

              <div style={{ paddingTop: "32px" }}>
                <button className="btn-ghost" style={{ fontSize: "13px" }}>
                  Load More Episodes
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <div
                className="bg-background"
                style={{ border: "1px solid hsl(var(--border))", padding: "24px" }}
              >
                <p className="text-label text-muted-foreground mb-4">All Divisions</p>
                <ul>
                  {divisions.map((d) => (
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
              </div>

              <div style={{ background: "#1B365D", padding: "24px" }}>
                <p className="text-label mb-3" style={{ color: "rgba(255,255,255,0.5)" }}>Subscribe</p>
                <h4
                  className="font-display text-white mb-4"
                  style={{ fontSize: "18px", fontWeight: 600, letterSpacing: "-0.01em" }}
                >
                  Follow the Network
                </h4>
                <div>
                  {["Spotify", "Apple Podcasts", "YouTube"].map((p, i) => (
                    <a
                      key={p}
                      href="#subscribe"
                      className="block font-body text-white/70 hover:text-white transition-colors py-2.5"
                      style={{ fontSize: "14px", borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.1)" : "none" }}
                    >
                      {p}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ABOUT ──────────────────────────────────────────────── */}
      <section id="about" className="bg-background" style={{ paddingTop: "80px", paddingBottom: "80px" }}>
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">

            <div className="lg:col-span-7">
              <div style={{ borderTop: "2px solid #111111", paddingTop: "24px", marginBottom: "32px" }}>
                <p className="text-label text-ink mb-3">About the Network</p>
                <h2
                  className="font-display text-foreground"
                  style={{ fontSize: "clamp(28px, 4vw, 36px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.1 }}
                >
                  A Platform Built for<br />Infrastructure Authority
                </h2>
              </div>
              <p className="font-body text-muted-foreground mb-5" style={{ fontSize: "16px", lineHeight: "1.65", maxWidth: "540px" }}>
                The Vision Podcast Network is a professional media platform designed to showcase the leadership, expertise, and operational capability of Vision Infrastructure Group Services' Infrastructure Divisions across the built environment.
              </p>
              <p className="font-body text-muted-foreground mb-10" style={{ fontSize: "16px", lineHeight: "1.65", maxWidth: "540px" }}>
                Each Division operates as an independent podcast authority — producing specialised industry conversations that serve professionals, clients, and stakeholders in their respective fields. VIGS is the platform organiser only.
              </p>
              <a href="#" className="btn-ghost">
                About Vision Infrastructure Group Services
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Stats panel */}
            <div className="lg:col-span-5">
              <div style={{ border: "1px solid hsl(var(--border))" }}>
                {[
                  { value: "12",         label: "Infrastructure Divisions", sub: "Each an independent authority"  },
                  { value: "VIGS",       label: "Platform Organiser",       sub: "Not a single podcast show"       },
                  { value: "Multi-Show", label: "Network Architecture",     sub: "Division-led model"              },
                  { value: "Built",      label: "Environment Focus",        sub: "Professional media platform"     },
                ].map((item, i) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-5"
                    style={{
                      padding: "24px",
                      borderBottom: i < 3 ? "1px solid hsl(var(--border))" : "none",
                    }}
                  >
                    <div
                      className="font-display text-ink shrink-0"
                      style={{ fontSize: "26px", fontWeight: 700, letterSpacing: "-0.02em", width: "100px", lineHeight: 1 }}
                    >
                      {item.value}
                    </div>
                    <div>
                      <div className="font-body text-foreground mb-0.5" style={{ fontSize: "14px", fontWeight: 600 }}>
                        {item.label}
                      </div>
                      <div className="font-body text-muted-foreground" style={{ fontSize: "13px" }}>
                        {item.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SUBSCRIBE ──────────────────────────────────────────── */}
      <section
        id="subscribe"
        style={{ background: "#1B365D", paddingTop: "80px", paddingBottom: "80px" }}
      >
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <div style={{ borderTop: "2px solid rgba(255,255,255,0.2)", paddingTop: "24px", marginBottom: "28px" }}>
                <p className="text-label mb-3" style={{ color: "rgba(255,255,255,0.5)" }}>Subscribe</p>
                <h2
                  className="font-display text-white"
                  style={{ fontSize: "clamp(28px, 4vw, 36px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.1 }}
                >
                  Follow the Network
                </h2>
              </div>
              <p className="font-body mb-8" style={{ fontSize: "16px", lineHeight: "1.6", color: "rgba(255,255,255,0.6)", maxWidth: "420px" }}>
                Subscribe to the Vision Podcast Network on your preferred platform and never miss an industry conversation.
              </p>

              {/* Platform buttons */}
              <div className="space-y-3">
                {[
                  { name: "Listen on Spotify",  sub: "Search 'Vision Podcast Network'" },
                  { name: "Apple Podcasts",      sub: "Available on Apple Podcasts"      },
                  { name: "Watch on YouTube",    sub: "Full video episodes"               },
                ].map((p) => (
                  <a
                    key={p.name}
                    href="#"
                    className="flex items-center justify-between font-body transition-colors group"
                    style={{
                      padding: "16px 20px",
                      border: "1px solid rgba(255,255,255,0.15)",
                      borderRadius: "4px",
                      textDecoration: "none",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)")}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)")}
                  >
                    <div>
                      <div className="text-white" style={{ fontSize: "14px", fontWeight: 600 }}>{p.name}</div>
                      <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", marginTop: "2px" }}>{p.sub}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-white/70 transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Individual division subscribe */}
            <div>
              <p className="text-label mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>
                Or subscribe to individual division shows
              </p>
              <div className="grid grid-cols-2 gap-1">
                {divisions.map((d) => (
                  <Link
                    key={d.id}
                    to={`/divisions/${d.slug}`}
                    className="flex items-center justify-between font-body text-white/70 hover:text-white group transition-colors"
                    style={{
                      padding: "12px 14px",
                      fontSize: "14px",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "4px",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)")}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                  >
                    <span>{d.shortName}</span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-60 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
