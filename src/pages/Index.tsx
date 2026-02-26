import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { divisions } from "@/data/divisions";
import { mockEpisodes } from "@/data/divisions";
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
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        {/* Overlay */}
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          {/* Network label */}
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="h-px w-12 bg-gold/60" />
            <span className="font-body text-xs tracking-[0.3em] uppercase text-gold">
              Powered by Vision Infrastructure Group Services
            </span>
            <div className="h-px w-12 bg-gold/60" />
          </div>

          {/* Title */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-none tracking-tight mb-6">
            VISION<br />
            <span className="text-gold">PODCAST</span><br />
            NETWORK
          </h1>

          {/* Subtitle */}
          <p className="font-body text-lg md:text-xl text-foreground/70 tracking-wide mb-12 max-w-2xl mx-auto">
            Industry Conversations Across Our Infrastructure Divisions
          </p>

          {/* Stats row */}
          <div className="flex items-center justify-center gap-10 mb-12">
            {[
              { value: "12", label: "Divisions" },
              { value: "Independent", label: "Authority Shows" },
              { value: "VIGS", label: "Platform" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-2xl md:text-3xl font-bold text-gold">{stat.value}</div>
                <div className="font-body text-xs tracking-widest uppercase text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#divisions"
            className="inline-flex items-center gap-3 gradient-gold px-8 py-4 font-body text-sm tracking-widest uppercase font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Explore Divisions
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-40">
          <ChevronDown className="w-5 h-5 text-foreground" />
        </div>
      </section>

      {/* ─── DIVISIONS GRID ─────────────────────────────────────── */}
      <section id="divisions" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          {/* Section header */}
          <div className="mb-14">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-8 bg-gold/60" />
              <span className="font-body text-xs tracking-[0.3em] uppercase text-gold">
                Featured Division Shows
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground max-w-2xl leading-tight">
              12 Independent Podcast Authorities
            </h2>
            <p className="font-body text-base text-muted-foreground mt-4 max-w-xl leading-relaxed">
              Each division operates as its own independent podcast channel — a specialised voice of authority within its infrastructure discipline.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {divisions.map((division, index) => (
              <div key={division.id} className="bg-background h-full">
                <DivisionCard division={division} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LATEST EPISODES ────────────────────────────────────── */}
      <section id="episodes" className="py-24 bg-navy">
        <div className="container mx-auto px-6">
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-8 bg-gold/60" />
                <span className="font-body text-xs tracking-[0.3em] uppercase text-gold">
                  Network Feed
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
                Latest Across the Network
              </h2>
            </div>

            {/* Filter */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setEpisodeFilter("all")}
                className={`font-body text-xs tracking-widest uppercase px-4 py-2 border transition-all ${
                  episodeFilter === "all"
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-border text-muted-foreground hover:border-gold/40 hover:text-foreground"
                }`}
              >
                All
              </button>
              {divisions.slice(0, 6).map((d) => (
                <button
                  key={d.id}
                  onClick={() => setEpisodeFilter(d.slug)}
                  className={`font-body text-xs tracking-widest uppercase px-4 py-2 border transition-all ${
                    episodeFilter === d.slug
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-border text-muted-foreground hover:border-gold/40 hover:text-foreground"
                  }`}
                >
                  {d.shortName}
                </button>
              ))}
            </div>
          </div>

          {/* Episode list */}
          <div className="space-y-px">
            {filteredEpisodes.length > 0 ? (
              filteredEpisodes.map((ep) => (
                <EpisodeRow key={ep.id} episode={ep} showDivisionTag />
              ))
            ) : (
              <div className="py-16 text-center">
                <p className="font-body text-muted-foreground">
                  No episodes yet for this division. Connect a feed in the admin panel.
                </p>
              </div>
            )}
          </div>

          {/* View all */}
          <div className="mt-10 text-center">
            <button className="font-body text-xs tracking-widest uppercase text-gold hover:text-gold-light transition-colors border border-gold/30 hover:border-gold/60 px-8 py-3">
              Load More Episodes
            </button>
          </div>
        </div>
      </section>

      {/* ─── ABOUT ──────────────────────────────────────────────── */}
      <section id="about" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-8 bg-gold/60" />
                <span className="font-body text-xs tracking-[0.3em] uppercase text-gold">
                  About the Network
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                A Platform Built for Infrastructure Authority
              </h2>
              <p className="font-body text-base text-muted-foreground leading-relaxed mb-6">
                The Vision Podcast Network is a professional platform designed to showcase the leadership, expertise, and operational capability of Vision Infrastructure Group Services' Infrastructure Divisions across the built environment.
              </p>
              <p className="font-body text-base text-muted-foreground leading-relaxed mb-10">
                Each Division operates as an independent podcast authority — producing specialised industry conversations that serve professionals, clients, and stakeholders in their respective fields.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-3 border border-gold text-gold hover:bg-gold hover:text-primary-foreground transition-all px-6 py-3 font-body text-xs tracking-widest uppercase font-semibold"
              >
                About Vision Infrastructure Group Services
                <ArrowDown className="w-3 h-3 rotate-[-90deg]" />
              </a>
            </div>

            {/* Stats panel */}
            <div className="grid grid-cols-2 gap-px bg-border">
              {[
                { value: "12", label: "Infrastructure Divisions", sub: "Each an independent authority" },
                { value: "VIGS", label: "Platform Organiser", sub: "Not a single podcast show" },
                { value: "Multi-Show", label: "Network Model", sub: "Division-led architecture" },
                { value: "Built", label: "Environment Focus", sub: "Professional media network" },
              ].map((item) => (
                <div key={item.label} className="bg-surface p-8">
                  <div className="font-display text-3xl font-bold text-gold mb-2">{item.value}</div>
                  <div className="font-body text-sm font-semibold text-foreground mb-1">{item.label}</div>
                  <div className="font-body text-xs text-muted-foreground">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SUBSCRIBE ──────────────────────────────────────────── */}
      <section id="subscribe" className="py-24 bg-navy-deep">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-8 bg-gold/60" />
              <span className="font-body text-xs tracking-[0.3em] uppercase text-gold">
                Subscribe
              </span>
              <div className="h-px w-8 bg-gold/60" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Subscribe to the Network
            </h2>
            <p className="font-body text-base text-muted-foreground mb-12">
              Follow the Vision Podcast Network on your preferred platform and never miss an industry conversation.
            </p>

            {/* Platform buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              {[
                { name: "Spotify", icon: "🎵", color: "hover:border-green-500/60 hover:text-green-400" },
                { name: "Apple Podcasts", icon: "🎙", color: "hover:border-purple-500/60 hover:text-purple-400" },
                { name: "YouTube", icon: "▶", color: "hover:border-red-500/60 hover:text-red-400" },
              ].map((platform) => (
                <a
                  key={platform.name}
                  href="#"
                  className={`flex items-center gap-3 border border-border bg-surface px-6 py-4 font-body text-sm font-semibold text-foreground transition-all duration-200 w-full sm:w-auto justify-center ${platform.color}`}
                >
                  <span className="text-base">{platform.icon}</span>
                  {platform.name}
                </a>
              ))}
            </div>

            <div className="divider-gold mb-10" />

            <p className="font-body text-sm text-muted-foreground mb-6">
              Or subscribe to individual division shows
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {divisions.map((d) => (
                <Link
                  key={d.id}
                  to={`/divisions/${d.slug}`}
                  className="font-body text-xs tracking-wide text-muted-foreground hover:text-gold border border-border hover:border-gold/40 px-3 py-1.5 transition-all"
                >
                  {d.shortName}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
