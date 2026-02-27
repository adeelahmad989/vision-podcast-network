import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { divisions } from "@/data/divisions";
import { useEpisodes } from "@/hooks/use-episodes";
import DbEpisodeRow from "@/components/DbEpisodeRow";
import DivisionCard from "@/components/DivisionCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SubscribeSection from "@/components/SubscribeSection";

const Index = () => {
  const [episodeFilter, setEpisodeFilter] = useState<string>("all");
  const [episodeLimit, setEpisodeLimit] = useState(8);
  const { episodes: filteredEpisodes, loading: episodesLoading } = useEpisodes(
    episodeFilter === "all" ? undefined : episodeFilter,
    episodeLimit
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ─── HERO ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-navy/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">

          <h1 className="font-display font-bold text-foreground leading-none mb-6">
            <span className="block text-5xl md:text-7xl lg:text-8xl">VISION</span>
            <span className="block text-5xl md:text-7xl lg:text-8xl text-gold">PODCAST</span>
            <span className="block text-5xl md:text-7xl lg:text-8xl">NETWORK</span>
          </h1>

          <p className="font-body text-lg md:text-xl text-muted-foreground mb-3 max-w-2xl mx-auto">
            Industry Conversations Across Our Infrastructure Divisions
          </p>
          <p className="font-body text-xs tracking-widest uppercase text-gold/70 mb-12">
            Powered by Vision Infrastructure Group Services
          </p>

          <div className="flex items-center justify-center gap-12 mb-12">
            <div className="text-center">
              <div className="font-display text-3xl font-bold text-foreground">12</div>
              <div className="font-body text-xs tracking-widest uppercase text-muted-foreground mt-1">Divisions</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl font-bold text-foreground">Independent</div>
              <div className="font-body text-xs tracking-widest uppercase text-muted-foreground mt-1">Authority Shows</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl font-bold text-gold">VIGS</div>
              <div className="font-body text-xs tracking-widest uppercase text-muted-foreground mt-1">Platform</div>
            </div>
          </div>

          <a
            href="#divisions"
            className="inline-flex items-center gap-3 gradient-gold px-10 py-4 font-body text-sm tracking-widest uppercase font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Explore Divisions
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-5 h-5 text-muted-foreground/40" />
        </div>
      </section>

      {/* ─── DIVISIONS GRID ─────────────────────────────────────── */}
      <section id="divisions" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-8 bg-gold/60" />
              <span className="font-body text-xs tracking-widest uppercase text-gold">Featured Division Shows</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              12 Independent Podcast{" "}
              <span className="text-gold">Authorities</span>
            </h2>
            <p className="font-body text-base text-muted-foreground max-w-2xl leading-relaxed">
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
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-8 bg-gold/60" />
                <span className="font-body text-xs tracking-widest uppercase text-gold">Latest Episodes</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Network Feed
              </h2>
              <p className="font-body text-sm text-muted-foreground mt-2">
                The most recent conversations across all 12 divisions
              </p>
            </div>

            {/* Division filter — two rows */}
            <div className="flex flex-col gap-2 max-w-xl">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => { setEpisodeFilter("all"); setEpisodeLimit(8); }}
                  className={`font-body text-xs tracking-widest uppercase px-3 py-1.5 border transition-colors ${
                    episodeFilter === "all"
                      ? "border-gold text-gold"
                      : "border-border text-muted-foreground hover:border-gold/40 hover:text-foreground"
                  }`}
                >
                  All
                </button>
                {divisions.slice(0, 6).map((d) => (
                  <button
                    key={d.id}
                    onClick={() => { setEpisodeFilter(d.slug); setEpisodeLimit(8); }}
                    className={`font-body text-xs tracking-widest uppercase px-3 py-1.5 border transition-colors ${
                      episodeFilter === d.slug
                        ? "border-gold text-gold"
                        : "border-border text-muted-foreground hover:border-gold/40 hover:text-foreground"
                    }`}
                  >
                    {d.shortName}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {divisions.slice(6).map((d) => (
                  <button
                    key={d.id}
                    onClick={() => { setEpisodeFilter(d.slug); setEpisodeLimit(8); }}
                    className={`font-body text-xs tracking-widest uppercase px-3 py-1.5 border transition-colors ${
                      episodeFilter === d.slug
                        ? "border-gold text-gold"
                        : "border-border text-muted-foreground hover:border-gold/40 hover:text-foreground"
                    }`}
                  >
                    {d.shortName}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Episode list */}
          <div className="space-y-px">
            {episodesLoading ? (
              [1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="h-24 bg-surface border border-border animate-pulse" />
              ))
            ) : filteredEpisodes.length > 0 ? (
              filteredEpisodes.map((ep) => (
                <DbEpisodeRow key={ep.id} episode={ep} showDivisionTag />
              ))
            ) : (
              <div className="py-16 text-center">
                <p className="font-body text-sm text-muted-foreground">
                  No episodes found. Add RSS feeds in the{" "}
                  <Link to="/admin" className="text-gold hover:text-gold-light underline">Admin Portal</Link>{" "}
                  and sync to populate episodes.
                </p>
              </div>
            )}
          </div>

          {/* Load more */}
          {filteredEpisodes.length >= episodeLimit && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setEpisodeLimit((l) => l + 8)}
                className="font-body text-xs tracking-widest uppercase text-gold hover:text-gold-light transition-colors border border-gold/30 hover:border-gold/60 px-8 py-3"
              >
                Load More Episodes
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─── ABOUT ──────────────────────────────────────────────── */}
      <section id="about" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-8 bg-gold/60" />
                <span className="font-body text-xs tracking-widest uppercase text-gold">About The Network</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                The Infrastructure <span className="text-gold">Intelligence</span> Platform
              </h2>
              <p className="font-body text-base text-muted-foreground leading-relaxed mb-6">
                Vision Podcast Network is the authoritative voice of Vision Infrastructure Group Services — a platform built for professionals across every discipline of the built environment.
              </p>
              <p className="font-body text-base text-muted-foreground leading-relaxed mb-8">
                Each of our 12 independent division shows delivers specialised expertise — from architecture and surveying to advisory and legal — creating the most comprehensive infrastructure podcast network in Australia.
              </p>
              <button
                onClick={() => document.getElementById("divisions")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 gradient-gold px-8 py-3 font-body text-xs tracking-widest uppercase font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Browse All Divisions
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {divisions.slice(0, 8).map((d) => (
                <a
                  key={d.id}
                  href={d.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-border hover:border-gold/40 bg-surface hover:bg-surface-hover p-4 transition-all"
                >
                  <div className="font-body text-xs text-foreground font-medium group-hover:text-gold transition-colors truncate">
                    {d.shortName}
                  </div>
                  <div className="font-body text-[10px] text-muted-foreground mt-0.5 truncate">
                    {d.description.slice(0, 40)}…
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SubscribeSection />
      <Footer />
    </div>
  );
};

export default Index;
