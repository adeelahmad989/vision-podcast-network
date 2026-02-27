import { useState, useEffect } from "react";
import { useParallax } from "@/hooks/use-parallax";
import { Link } from "react-router-dom";
import { ArrowDown, ChevronRight, Play, Users, Headphones, Globe2, TrendingUp, Mic } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { divisions } from "@/data/divisions";
import { useEpisodes } from "@/hooks/use-episodes";
import { useInView } from "@/hooks/use-in-view";
import DbEpisodeRow from "@/components/DbEpisodeRow";
import DivisionCard from "@/components/DivisionCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SubscribeSection from "@/components/SubscribeSection";

/* ── Animated counter ────────────────────────────────────── */
function useCounter(target: number, duration = 1600, trigger: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, trigger]);
  return count;
}

/* ── Reveal wrapper – fades + slides children on scroll ─── */
const Reveal = ({
  children,
  className = "",
  delay = 0,
  inView,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  inView: boolean;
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

/* ── Stat card ───────────────────────────────────────────── */
const StatCard = ({
  icon: Icon, value, suffix, label, triggered, delay,
}: {
  icon: React.ElementType; value: number; suffix: string; label: string; triggered: boolean; delay: number;
}) => {
  const count = useCounter(value, 1600, triggered);
  return (
    <div
      style={{
        opacity: triggered ? 1 : 0,
        transform: triggered ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
      className="flex flex-col items-center text-center p-6 rounded-2xl glass border border-border/50 card-hover"
    >
      <div className="w-10 h-10 rounded-xl gradient-blue flex items-center justify-center mb-3 shadow-[0_0_16px_hsl(217_91%_60%_/_0.3)]">
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div className="font-display text-3xl font-bold text-foreground mb-1">
        {count}{suffix}
      </div>
      <div className="font-body text-xs text-muted-foreground tracking-wide">{label}</div>
    </div>
  );
};

const Index = () => {
  const [episodeFilter, setEpisodeFilter] = useState<string>("all");
  const [episodeLimit, setEpisodeLimit] = useState(8);
  const { episodes: filteredEpisodes, loading: episodesLoading } = useEpisodes(
    episodeFilter === "all" ? undefined : episodeFilter,
    episodeLimit
  );

  // Per-section IntersectionObserver refs
  const { ref: statsRef, inView: statsInView } = useInView(0.15);
  const { ref: statsHeaderRef, inView: statsHeaderInView } = useInView(0.2);
  const { ref: divisionsHeaderRef, inView: divisionsHeaderInView } = useInView(0.2);
  const { ref: divisionsGridRef, inView: divisionsGridInView } = useInView(0.05);
  const { ref: episodesHeaderRef, inView: episodesHeaderInView } = useInView(0.2);
  const { ref: episodesListRef, inView: episodesListInView } = useInView(0.05);
  const { ref: aboutLeftRef, inView: aboutLeftInView } = useInView(0.2);
  const { ref: aboutRightRef, inView: aboutRightInView } = useInView(0.1);
  const { ref: ctaRef, inView: ctaInView } = useInView(0.2);

  const parallax = useParallax(0.4);
  const { ref: heroContentRef, inView: heroInView } = useInView(0.05);
  const filterRow1 = divisions.slice(0, 6);
  const filterRow2 = divisions.slice(6);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* ─── HERO ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{
            backgroundImage: `url(${heroBg})`,
            transform: `scale(1.1) translateY(${parallax}px)`,
            willChange: "transform",
          }}
        />
        <div className="absolute inset-0 bg-[hsl(222_20%_6%_/_0.82)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(222_20%_6%_/_0.3)] via-transparent to-background" />
        <div className="absolute inset-0 mesh-bg pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-blue/5 blur-[120px] pointer-events-none" />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto" ref={heroContentRef}>
          <div style={{ opacity: heroInView ? 1 : 0, transform: heroInView ? "translateY(0)" : "translateY(32px)", transition: "opacity 0.7s ease 0ms, transform 0.7s ease 0ms" }} className="flex justify-center mb-8">
            <span className="section-label"><Mic className="w-3 h-3" />Australia's Premier Infrastructure Podcast Network</span>
          </div>
          <div style={{ opacity: heroInView ? 1 : 0, transform: heroInView ? "translateY(0)" : "translateY(32px)", transition: "opacity 0.7s ease 140ms, transform 0.7s ease 140ms" }}>
            <h1 className="font-display font-extrabold text-foreground leading-[0.95] tracking-tight mb-6">
              <span className="block text-5xl md:text-7xl lg:text-[5.5rem]">Industry Intelligence</span>
              <span className="block text-5xl md:text-7xl lg:text-[5.5rem] bg-gradient-to-r from-blue via-blue-glow to-violet bg-clip-text text-transparent mt-1">Across 12 Divisions</span>
            </h1>
          </div>
          <div style={{ opacity: heroInView ? 1 : 0, transform: heroInView ? "translateY(0)" : "translateY(32px)", transition: "opacity 0.7s ease 260ms, transform 0.7s ease 260ms" }}>
            <p className="font-body text-lg md:text-xl text-muted-foreground mb-2 max-w-2xl mx-auto leading-relaxed">
              Expert conversations across every discipline of the built environment — architecture, civils, legal, and beyond.
            </p>
          </div>
          <div style={{ opacity: heroInView ? 1 : 0, transform: heroInView ? "translateY(0)" : "translateY(32px)", transition: "opacity 0.7s ease 340ms, transform 0.7s ease 340ms" }}>
            <p className="font-body text-xs tracking-[0.2em] uppercase text-gold/80 mb-10">Powered by Vision Infrastructure Group Services</p>
          </div>
          <div style={{ opacity: heroInView ? 1 : 0, transform: heroInView ? "translateY(0)" : "translateY(32px)", transition: "opacity 0.7s ease 420ms, transform 0.7s ease 420ms" }} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <a href="#divisions" className="inline-flex items-center gap-2.5 gradient-blue px-8 py-4 rounded-xl font-body text-sm font-semibold text-white hover:opacity-90 transition-all shadow-[0_0_24px_hsl(217_91%_60%_/_0.35)] hover:shadow-[0_0_36px_hsl(217_91%_60%_/_0.55)] hover:-translate-y-0.5">
              <Play className="w-4 h-4" />Explore Shows
            </a>
            <a href="https://www.vigs.com.au" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl font-body text-sm font-semibold text-foreground border border-border/80 hover:border-blue/40 hover:bg-surface transition-all hover:-translate-y-0.5">
              Partner With Us<ChevronRight className="w-4 h-4" />
            </a>
          </div>
          <div style={{ opacity: heroInView ? 1 : 0, transform: heroInView ? "translateY(0)" : "translateY(32px)", transition: "opacity 0.7s ease 520ms, transform 0.7s ease 520ms" }} className="flex items-center justify-center gap-8 md:gap-14 text-center">
            <div><div className="font-display text-2xl font-bold text-foreground">12</div><div className="font-body text-xs text-muted-foreground tracking-wide mt-0.5">Expert Shows</div></div>
            <div className="w-px h-8 bg-border" />
            <div><div className="font-display text-2xl font-bold text-foreground">Independent</div><div className="font-body text-xs text-muted-foreground tracking-wide mt-0.5">Authority Channels</div></div>
            <div className="w-px h-8 bg-border" />
            <div><div className="font-display text-2xl font-bold text-gold">VIGS</div><div className="font-body text-xs text-muted-foreground tracking-wide mt-0.5">Platform</div></div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <ArrowDown className="w-5 h-5 text-muted-foreground" />
        </div>
      </section>

      {/* ─── TRUST / STATS ──────────────────────────────────────── */}
      <section className="py-20 bg-surface/50 border-y border-border/50" ref={statsRef}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-12" ref={statsHeaderRef}>
            <Reveal inView={statsHeaderInView} delay={0}>
              <span className="section-label">Network Impact</span>
            </Reveal>
            <Reveal inView={statsHeaderInView} delay={100}>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-3">
                Built for Infrastructure{" "}
                <span className="bg-gradient-to-r from-blue to-violet bg-clip-text text-transparent">Professionals</span>
              </h2>
            </Reveal>
            <Reveal inView={statsHeaderInView} delay={200}>
              <p className="font-body text-base text-muted-foreground max-w-xl mx-auto">
                Trusted by practitioners, developers, and decision-makers across Australia's built environment sector.
              </p>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <StatCard icon={Mic}       value={12} suffix="+"  label="Division Shows"    triggered={statsInView} delay={0}   />
            <StatCard icon={Headphones} value={50} suffix="K+" label="Total Downloads"  triggered={statsInView} delay={100} />
            <StatCard icon={Users}     value={15} suffix="K+" label="Active Listeners"  triggered={statsInView} delay={200} />
            <StatCard icon={Globe2}    value={40} suffix="+"  label="Countries Reached" triggered={statsInView} delay={300} />
          </div>
        </div>
      </section>

      {/* ─── DIVISIONS GRID ─────────────────────────────────────── */}
      <section id="divisions" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="mb-14" ref={divisionsHeaderRef}>
            <Reveal inView={divisionsHeaderInView} delay={0}>
              <span className="section-label">Featured Division Shows</span>
            </Reveal>
            <Reveal inView={divisionsHeaderInView} delay={120}>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4 tracking-tight">
                12 Independent Podcast{" "}
                <span className="bg-gradient-to-r from-blue to-violet bg-clip-text text-transparent">Authorities</span>
              </h2>
            </Reveal>
            <Reveal inView={divisionsHeaderInView} delay={220}>
              <p className="font-body text-base text-muted-foreground max-w-2xl leading-relaxed">
                Each division operates as its own independent podcast channel — a specialised voice of authority within its infrastructure discipline.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" ref={divisionsGridRef}>
            {divisions.map((division, index) => (
              <div
                key={division.id}
                style={{
                  opacity: divisionsGridInView ? 1 : 0,
                  transform: divisionsGridInView ? "translateY(0)" : "translateY(32px)",
                  transition: `opacity 0.6s ease ${index * 60}ms, transform 0.6s ease ${index * 60}ms`,
                }}
              >
                <DivisionCard division={division} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LATEST EPISODES ────────────────────────────────────── */}
      <section id="episodes" className="py-24 bg-navy/60">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12" ref={episodesHeaderRef}>
            <div>
              <Reveal inView={episodesHeaderInView} delay={0}>
                <span className="section-label">Latest Episodes</span>
              </Reveal>
              <Reveal inView={episodesHeaderInView} delay={100}>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 tracking-tight">
                  Network Feed
                </h2>
                <p className="font-body text-sm text-muted-foreground mt-2">
                  The most recent conversations across all 12 divisions
                </p>
              </Reveal>
            </div>

            <Reveal inView={episodesHeaderInView} delay={200} className="flex flex-col gap-2 max-w-lg">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => { setEpisodeFilter("all"); setEpisodeLimit(8); }}
                  className={`font-body text-xs font-medium px-3.5 py-1.5 rounded-full border transition-all ${
                    episodeFilter === "all"
                      ? "border-blue/60 text-blue bg-blue/10"
                      : "border-border/60 text-muted-foreground hover:border-blue/30 hover:text-foreground"
                  }`}
                >
                  All
                </button>
                {filterRow1.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => { setEpisodeFilter(d.slug); setEpisodeLimit(8); }}
                    className={`font-body text-xs font-medium px-3.5 py-1.5 rounded-full border transition-all ${
                      episodeFilter === d.slug
                        ? "border-blue/60 text-blue bg-blue/10"
                        : "border-border/60 text-muted-foreground hover:border-blue/30 hover:text-foreground"
                    }`}
                  >
                    {d.shortName}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {filterRow2.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => { setEpisodeFilter(d.slug); setEpisodeLimit(8); }}
                    className={`font-body text-xs font-medium px-3.5 py-1.5 rounded-full border transition-all ${
                      episodeFilter === d.slug
                        ? "border-blue/60 text-blue bg-blue/10"
                        : "border-border/60 text-muted-foreground hover:border-blue/30 hover:text-foreground"
                    }`}
                  >
                    {d.shortName}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-2" ref={episodesListRef}>
            {episodesLoading ? (
              [1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="h-24 bg-surface rounded-xl border border-border animate-pulse" />
              ))
            ) : filteredEpisodes.length > 0 ? (
              filteredEpisodes.map((ep, i) => (
                <div
                  key={ep.id}
                  style={{
                    opacity: episodesListInView ? 1 : 0,
                    transform: episodesListInView ? "translateY(0)" : "translateY(20px)",
                    transition: `opacity 0.5s ease ${i * 50}ms, transform 0.5s ease ${i * 50}ms`,
                  }}
                >
                  <DbEpisodeRow episode={ep} showDivisionTag />
                </div>
              ))
            ) : (
              <div className="py-20 text-center rounded-2xl border border-border/50 bg-surface/40">
                <div className="w-14 h-14 rounded-2xl bg-surface border border-border/50 flex items-center justify-center mx-auto mb-4">
                  <Mic className="w-6 h-6 text-muted-foreground/40" />
                </div>
                <p className="font-body text-sm text-muted-foreground">
                  No episodes found. Add RSS feeds in the{" "}
                  <Link to="/admin" className="text-blue hover:text-blue-glow underline">Admin Portal</Link>{" "}
                  to populate this feed.
                </p>
              </div>
            )}
          </div>

          {filteredEpisodes.length >= episodeLimit && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setEpisodeLimit((l) => l + 8)}
                className="inline-flex items-center gap-2 font-body text-sm font-medium text-blue hover:text-blue-glow transition-colors border border-blue/25 hover:border-blue/50 px-8 py-3 rounded-xl hover:bg-blue/5"
              >
                Load More Episodes
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─── ABOUT ──────────────────────────────────────────────── */}
      <section id="about" className="py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 mesh-bg pointer-events-none" />
        <div className="relative container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div ref={aboutLeftRef}>
              <Reveal inView={aboutLeftInView} delay={0}>
                <span className="section-label-gold">About The Network</span>
              </Reveal>
              <Reveal inView={aboutLeftInView} delay={100}>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6 tracking-tight">
                  The Infrastructure{" "}
                  <span className="text-gold">Intelligence</span>{" "}
                  Platform
                </h2>
              </Reveal>
              <Reveal inView={aboutLeftInView} delay={180}>
                <p className="font-body text-base text-muted-foreground leading-relaxed mb-5">
                  Vision Podcast Network is the authoritative voice of Vision Infrastructure Group Services — a platform built for professionals across every discipline of the built environment.
                </p>
                <p className="font-body text-base text-muted-foreground leading-relaxed mb-8">
                  Each of our 12 independent division shows delivers specialised expertise — from architecture and surveying to advisory and legal — creating the most comprehensive infrastructure podcast network in Australia.
                </p>
              </Reveal>
              <Reveal inView={aboutLeftInView} delay={260}>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => document.getElementById("divisions")?.scrollIntoView({ behavior: "smooth" })}
                    className="inline-flex items-center gap-2 gradient-blue px-6 py-3 rounded-xl font-body text-sm font-semibold text-white hover:opacity-90 transition-opacity shadow-[0_0_16px_hsl(217_91%_60%_/_0.25)]"
                  >
                    Browse All Divisions
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <a
                    href="https://www.vigs.com.au"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-body text-sm font-semibold text-foreground border border-border/80 hover:border-blue/40 hover:bg-surface transition-all"
                  >
                    Visit VIGS
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="grid grid-cols-2 gap-3" ref={aboutRightRef}>
              {divisions.slice(0, 8).map((d, i) => (
                <div
                  key={d.id}
                  style={{
                    opacity: aboutRightInView ? 1 : 0,
                    transform: aboutRightInView ? "translateY(0)" : "translateY(24px)",
                    transition: `opacity 0.55s ease ${i * 55}ms, transform 0.55s ease ${i * 55}ms`,
                  }}
                >
                  <a
                    href={d.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-xl border border-border/60 hover:border-blue/30 bg-surface hover:bg-surface-hover p-4 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="font-display text-sm font-semibold text-foreground group-hover:text-blue transition-colors">
                      {d.shortName}
                    </div>
                    <div className="font-body text-[11px] text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                      {d.description.slice(0, 48)}…
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── PREMIUM CTA BLOCK ──────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden" ref={ctaRef}>
        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(217_91%_12%)] via-[hsl(222_20%_8%)] to-[hsl(262_30%_10%)]" />
        <div className="absolute inset-0 mesh-bg pointer-events-none" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-blue/8 blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-violet/8 blur-[100px] pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px divider-blue" />
        <div className="absolute bottom-0 left-0 right-0 h-px divider-blue" />

        <div className="relative container mx-auto px-6 text-center max-w-3xl">
          <Reveal inView={ctaInView} delay={0}>
            <span className="section-label mb-6 inline-flex">
              <TrendingUp className="w-3 h-3" />
              Partner With The Network
            </span>
          </Reveal>
          <Reveal inView={ctaInView} delay={120}>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-foreground mt-6 mb-6 tracking-tight leading-tight">
              Launch, Scale & Monetize Your{" "}
              <span className="bg-gradient-to-r from-blue via-blue-glow to-violet bg-clip-text text-transparent">
                Podcast With Us
              </span>
            </h2>
          </Reveal>
          <Reveal inView={ctaInView} delay={220}>
            <p className="font-body text-base md:text-lg text-muted-foreground mb-10 leading-relaxed">
              Join Australia's most credible infrastructure podcast network. Access 12 established audience channels, professional production support, and a media platform built for industry authority.
            </p>
          </Reveal>
          <Reveal inView={ctaInView} delay={320}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://www.vigs.com.au"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 gradient-blue px-8 py-4 rounded-xl font-body text-sm font-semibold text-white hover:opacity-90 transition-all shadow-[0_0_32px_hsl(217_91%_60%_/_0.4)] hover:shadow-[0_0_48px_hsl(217_91%_60%_/_0.6)] hover:-translate-y-0.5 animate-pulse-glow"
              >
                Partner With VIGS
                <ChevronRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => document.getElementById("subscribe")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-body text-sm font-semibold text-foreground border border-border/80 hover:border-blue/40 hover:bg-surface transition-all hover:-translate-y-0.5"
              >
                Subscribe to Updates
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <SubscribeSection />
      <Footer />
    </div>
  );
};

export default Index;
