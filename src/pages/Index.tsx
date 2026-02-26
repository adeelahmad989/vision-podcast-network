import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react";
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
      <section className="relative min-h-screen flex items-end pb-24 overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        {/* Overlay */}
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[hsl(220_20%_5%)] to-transparent" />

        <div className="relative z-10 container mx-auto px-6 w-full">
          <div className="max-w-4xl">
            {/* Overline */}
            <p className="label-overline text-ink-light mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-ink-light" />
              Powered by Vision Infrastructure Group Services
            </p>

            {/* Title */}
            <h1 className="font-display font-bold text-white leading-none tracking-tight mb-6"
              style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
            >
              Vision<br />
              <span className="italic font-normal">Podcast</span><br />
              Network
            </h1>

            {/* Subtitle */}
            <p className="font-body text-lg text-white/60 mb-10 max-w-xl leading-relaxed">
              Industry conversations across our 12 independent infrastructure divisions.
            </p>

            {/* CTA */}
            <div className="flex items-center gap-6">
              <a
                href="#divisions"
                className="inline-flex items-center gap-3 bg-ink text-white px-8 py-3.5 font-body text-[11px] tracking-[0.12em] uppercase font-semibold hover:bg-ink-light transition-colors"
              >
                Explore Divisions
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              <a
                href="#about"
                className="font-body text-[11px] tracking-[0.12em] uppercase text-white/50 hover:text-white transition-colors"
              >
                About the Network
              </a>
            </div>
          </div>

          {/* Stats — bottom right */}
          <div className="absolute bottom-24 right-6 hidden lg:flex flex-col gap-6 text-right">
            {[
              { value: "12", label: "Independent Divisions" },
              { value: "Multi-Show", label: "Network Architecture" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display font-bold text-white text-2xl leading-none">{s.value}</div>
                <div className="label-overline text-white/40 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-30">
          <ChevronDown className="w-4 h-4 text-white animate-bounce" />
        </div>
      </section>

      {/* ─── DIVISION NETWORK (PRIMARY) ─────────────────────────── */}
      <section id="divisions" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          {/* Section header — editorial style */}
          <div className="border-t-2 border-foreground pt-8 mb-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="label-overline text-ink mb-3">Division Network</p>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
                  12 Independent<br />Podcast Authorities
                </h2>
              </div>
              <p className="font-body text-sm text-muted-foreground max-w-sm leading-relaxed md:text-right">
                Each division operates as its own independent podcast channel — a specialised voice of authority within its infrastructure discipline.
              </p>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {divisions.map((division, index) => (
              <DivisionCard key={division.id} division={division} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── LATEST ACROSS THE NETWORK ──────────────────────────── */}
      <section id="episodes" className="py-24 bg-surface border-y border-border">
        <div className="container mx-auto px-6">
          {/* Section header */}
          <div className="border-t-2 border-foreground pt-8 mb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div>
                <p className="label-overline text-ink mb-3">Network Feed</p>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
                  Latest Across<br />the Network
                </h2>
              </div>

              {/* Filter */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setEpisodeFilter("all")}
                  className={`font-body text-[10px] tracking-[0.1em] uppercase px-3.5 py-2 border transition-all ${
                    episodeFilter === "all"
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                  }`}
                >
                  All
                </button>
                {divisions.slice(0, 6).map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setEpisodeFilter(d.slug)}
                    className={`font-body text-[10px] tracking-[0.1em] uppercase px-3.5 py-2 border transition-all ${
                      episodeFilter === d.slug
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                    }`}
                  >
                    {d.shortName}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Two-column layout: episodes + sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Episode list */}
            <div className="lg:col-span-2">
              {filteredEpisodes.length > 0 ? (
                <div>
                  {filteredEpisodes.map((ep) => (
                    <EpisodeRow key={ep.id} episode={ep} showDivisionTag />
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center border border-border">
                  <p className="font-body text-sm text-muted-foreground">
                    No episodes yet for this division.
                  </p>
                </div>
              )}

              <div className="pt-8">
                <button className="font-body text-[11px] tracking-[0.12em] uppercase text-ink hover:text-ink-light transition-colors border border-ink/30 hover:border-ink px-6 py-3 flex items-center gap-2">
                  Load More Episodes
                  <ArrowDown className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-background border border-border p-6 mb-6">
                <p className="label-overline text-muted-foreground mb-4">All Divisions</p>
                <ul className="space-y-2">
                  {divisions.map((d) => (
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
                </ul>
              </div>

              <div className="bg-charcoal text-white p-6">
                <p className="label-overline text-ink-light mb-3">Subscribe</p>
                <p className="font-display text-lg font-semibold mb-4 leading-snug">
                  Follow the Network
                </p>
                <div className="space-y-2">
                  {["Spotify", "Apple Podcasts", "YouTube"].map((p) => (
                    <a
                      key={p}
                      href="#subscribe"
                      className="block font-body text-sm text-white/70 hover:text-white transition-colors py-1.5 border-b border-white/10 last:border-0"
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
      <section id="about" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-7">
              <div className="border-t-2 border-foreground pt-8 mb-8">
                <p className="label-overline text-ink mb-4">About the Network</p>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
                  A Platform Built for<br />Infrastructure Authority
                </h2>
              </div>
              <p className="font-body text-base text-muted-foreground leading-relaxed mb-5 max-w-xl">
                The Vision Podcast Network is a professional media platform designed to showcase the leadership, expertise, and operational capability of Vision Infrastructure Group Services' Infrastructure Divisions across the built environment.
              </p>
              <p className="font-body text-base text-muted-foreground leading-relaxed mb-10 max-w-xl">
                Each Division operates as an independent podcast authority — producing specialised industry conversations that serve professionals, clients, and stakeholders in their respective fields. VIGS is the platform organiser only.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-3 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-all px-6 py-3 font-body text-[11px] tracking-[0.12em] uppercase font-semibold"
              >
                About Vision Infrastructure Group Services
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Stats panel — editorial */}
            <div className="lg:col-span-5">
              <div className="space-y-0 border border-border">
                {[
                  { value: "12", label: "Infrastructure Divisions", sub: "Each an independent authority" },
                  { value: "VIGS", label: "Platform Organiser", sub: "Not a single podcast show" },
                  { value: "Multi-Show", label: "Network Architecture", sub: "Division-led model" },
                  { value: "Built", label: "Environment Focus", sub: "Professional media platform" },
                ].map((item, i) => (
                  <div
                    key={item.label}
                    className={`p-8 ${i < 3 ? "border-b border-border" : ""} flex gap-6 items-start`}
                  >
                    <div className="font-display text-3xl font-bold text-ink leading-none shrink-0 w-24">{item.value}</div>
                    <div>
                      <div className="font-body text-sm font-semibold text-foreground mb-1">{item.label}</div>
                      <div className="font-body text-xs text-muted-foreground">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SUBSCRIBE ──────────────────────────────────────────── */}
      <section id="subscribe" className="py-24 bg-charcoal text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="border-t-2 border-ink pt-8 mb-8">
                <p className="label-overline text-ink-light mb-4">Subscribe</p>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight">
                  Follow the<br />Network
                </h2>
              </div>
              <p className="font-body text-base text-white/60 mb-10 max-w-md leading-relaxed">
                Subscribe to the Vision Podcast Network on your preferred platform and never miss an industry conversation.
              </p>

              {/* Platform buttons */}
              <div className="space-y-3">
                {[
                  { name: "Listen on Spotify", sub: "Search 'Vision Podcast Network'" },
                  { name: "Apple Podcasts", sub: "Available on Apple Podcasts" },
                  { name: "Watch on YouTube", sub: "Full video episodes" },
                ].map((platform) => (
                  <a
                    key={platform.name}
                    href="#"
                    className="flex items-center justify-between border border-white/15 hover:border-ink px-6 py-4 font-body transition-all group"
                  >
                    <div>
                      <div className="font-body text-sm font-semibold text-white">{platform.name}</div>
                      <div className="font-body text-xs text-white/40 mt-0.5">{platform.sub}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-ink group-hover:translate-x-1 transition-all" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="font-body text-sm text-white/40 mb-6 label-overline">
                Or subscribe to individual division shows
              </p>
              <div className="grid grid-cols-2 gap-1">
                {divisions.map((d) => (
                  <Link
                    key={d.id}
                    to={`/divisions/${d.slug}`}
                    className="font-body text-sm text-white/60 hover:text-white border border-white/10 hover:border-white/30 px-4 py-3 transition-all flex items-center justify-between group"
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
