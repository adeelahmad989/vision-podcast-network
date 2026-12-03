import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ChevronRight, Play, Users, Headphones, Globe2, TrendingUp, Mic, Building2, Scale, BriefcaseBusiness, Store, Sparkles } from "lucide-react";
import { studioTour, studioPhotos } from "@/lib/studio-details";
import { Button } from "@/components/ui/button";
import { divisions } from "@/data/divisions";
import { useEpisodes } from "@/hooks/use-episodes";
import { useInView } from "@/hooks/use-in-view";
import DbEpisodeRow from "@/components/DbEpisodeRow";
import DivisionCard from "@/components/DivisionCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SubscribeSection from "@/components/SubscribeSection";
import WhySection from "@/components/WhySection";

import SocialProofSection from "@/components/SocialProofSection";
import HeroWaveform from "@/components/HeroWaveform";

/* ── Animated counter ────────────────────────────────────── */
function useCounter(target: number, duration = 1600, trigger: boolean) {
  const [count, setCount] = useState(import.meta.env.SSR ? target : 0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, trigger]);
  return count;
}

/* ── Reveal wrapper ─────────────────────────────────────── */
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
  icon: Icon,
  value,
  suffix,
  label,
  triggered,
  delay,
}: {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
  triggered: boolean;
  delay: number;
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
        {count}
        {suffix}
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
    episodeLimit,
  );

  const { ref: statsRef, inView: statsInView } = useInView(0.15);
  const { ref: statsHeaderRef, inView: statsHeaderInView } = useInView(0.2);
  const { ref: divisionsHeaderRef, inView: divisionsHeaderInView } = useInView(0.2);
  const { ref: divisionsGridRef, inView: divisionsGridInView } = useInView(0.05);
  const { ref: episodesHeaderRef, inView: episodesHeaderInView } = useInView(0.2);
  const { ref: episodesListRef, inView: episodesListInView } = useInView(0.05);
  const { ref: aboutLeftRef, inView: aboutLeftInView } = useInView(0.2);
  const { ref: aboutRightRef, inView: aboutRightInView } = useInView(0.1);
  const { ref: ctaRef, inView: ctaInView } = useInView(0.2);

  const { ref: heroContentRef, inView: heroInView } = useInView(0.05);
  const filterRow1 = divisions.slice(0, 6);
  const filterRow2 = divisions.slice(6);

  // Merged Civils + Plumbing for display (they share the VIGS divisions page)
  const CIVILS_PLUMBING_SLUGS = ["civils", "plumbing"];
  const civilsBase = divisions.find((d) => d.slug === "civils");
  const civilsPlumbingMerged = {
    ...civilsBase,
    id: "civils-plumbing",
    slug: "civils-plumbing",
    name: "Civils & Plumbing Podcast",
    shortName: "Civils & Plumbing",
    description: "Earthmoving, excavation, plumbing services, infrastructure preparation, and site continuity.",
    websiteUrl: "https://www.vigs.com.au/divisions",
  };
  const otherDivisions = divisions.filter((d) => !CIVILS_PLUMBING_SLUGS.includes(d.slug));
  const aboutCards = [civilsPlumbingMerged, ...otherDivisions.slice(0, 7)];
  const gridDivisions = divisions;

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Global noise texture */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.018]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />

      <Navbar />
      <main>

      {/* ─── HERO ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background studio video (muted autoplay approved), studio photo fallback */}
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${studioTour.poster})` }} aria-hidden="true">
          <video src={studioTour.url} poster={studioTour.poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-[hsl(180_15%_5%_/_0.72)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(180_15%_5%_/_0.3)] via-transparent to-background" />
        <div className="absolute inset-0 mesh-bg pointer-events-none" />

        {/* Deep radial glow layers */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-blue/6 blur-[140px] pointer-events-none" />
        <div className="absolute top-2/3 left-1/4 w-[400px] h-[400px] rounded-full bg-violet/5 blur-[120px] pointer-events-none" />

        {/* Floating geometric accent shapes */}
        <div
          className="absolute top-[18%] left-[8%] w-24 h-24 rounded-2xl border border-blue/10 bg-blue/3 rotate-12 pointer-events-none"
          style={{ animation: "float 8s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-[22%] right-[7%] w-16 h-16 rounded-xl border border-violet/10 bg-violet/3 -rotate-6 pointer-events-none"
          style={{ animation: "float 10s ease-in-out infinite 2s" }}
        />
        <div
          className="absolute top-[55%] left-[5%] w-10 h-10 rounded-lg border border-blue/10 rotate-45 pointer-events-none"
          style={{ animation: "float 12s ease-in-out infinite 1s" }}
        />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-32 pb-36 md:pt-36 md:pb-40" ref={heroContentRef}>
          {/* Badge */}
          <div
            style={{
              opacity: heroInView ? 1 : 0,
              transform: heroInView ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.7s ease 0ms, transform 0.7s ease 0ms",
            }}
            className="flex justify-center mb-6"
          >
            <span className="section-label">
              <Mic className="w-3 h-3" />
              Professional Podcast &amp; Video Recording Studio
            </span>
          </div>

          {/* Waveform accent */}
          <div
            style={{ opacity: heroInView ? 1 : 0, transition: "opacity 0.7s ease 60ms" }}
            className="flex justify-center mb-5"
          >
            <HeroWaveform />
          </div>

          {/* Headline */}
          <div
            
          >
            <h1 className="font-display font-extrabold text-foreground leading-[1.15] tracking-normal mb-4">
              <span className="block text-4xl sm:text-6xl lg:text-7xl xl:text-8xl">Podcast Studio Wollongong</span>
              <span className="block text-4xl sm:text-6xl lg:text-7xl xl:text-8xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mt-1 pb-3">
                Marketed by Digital Grace Marketing
              </span>
            </h1>
          </div>

          {/* Tagline */}
          <div
            
          >
            <p className="font-display text-lg md:text-xl font-medium text-foreground/80 mb-3 max-w-xl mx-auto leading-relaxed tracking-tight">
              Your Voice. Your Story. Professionally Recorded.
            </p>
          </div>

          {/* Sub */}
          <div
            
          >
            <p className="font-body text-sm md:text-base text-muted-foreground mb-3 max-w-2xl mx-auto leading-relaxed">
              A dedicated podcast and video recording studio serving Wollongong, the Illawarra and the South Coast.
              Professional recording packages for creators, businesses and industry professionals.
            </p>
          </div>

          {/* CTAs */}
          <div
            style={{
              opacity: heroInView ? 1 : 0,
              transform: heroInView ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.7s ease 440ms, transform 0.7s ease 440ms",
            }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 mb-14"
          >
            <Link
              to="/book"
              className="inline-flex items-center gap-2.5 gradient-blue px-8 py-4 rounded-xl font-body text-sm font-semibold text-white hover:opacity-90 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Play className="w-4 h-4" />
              Book a Podcast Session
            </Link>
            <Link
              to="/studio-hire"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl font-body text-sm font-semibold text-foreground border border-border/80 hover:border-blue/40 hover:bg-surface transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              Explore Studio &amp; Pricing
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Stats bar */}
          <div
            style={{
              opacity: heroInView ? 1 : 0,
              transform: heroInView ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.7s ease 540ms, transform 0.7s ease 540ms",
            }}
            className="flex items-center justify-center gap-8 md:gap-14 text-center"
          >
            <div>
              <div className="font-display text-2xl font-bold text-foreground">12</div>
              <div className="font-body text-xs text-muted-foreground tracking-wide mt-0.5">Expert Shows</div>
            </div>
            <div className="w-px h-8 bg-border" />
            <div>
              <div className="font-display text-2xl font-bold text-foreground">Independent</div>
              <div className="font-body text-xs text-muted-foreground tracking-wide mt-0.5">Authority Channels</div>
            </div>
          </div>
        </div>

        {/* Hero bottom divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px divider-blue" />
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
          <ArrowDown className="w-5 h-5 text-muted-foreground" />
        </div>
      </section>

      <section aria-labelledby="industries-heading" className="py-16 md:py-20 border-b border-border bg-surface/40">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <span className="section-label">For every business</span>
              <h2 id="industries-heading" className="font-display text-3xl md:text-4xl font-bold text-foreground leading-tight tracking-normal mt-5">A studio for every industry</h2>
              <p className="font-body text-base text-muted-foreground leading-relaxed mt-5 max-w-[680px]">Your industry doesn't limit your story. Our podcast and video recording studio is for any business—not just construction and infrastructure. Share your expertise, introduce your business or record a conversation that matters to your audience.</p>
              <ul className="grid sm:grid-cols-2 gap-x-6 mt-7">
                {[
                  { name: "Real estate", icon: Building2 },
                  { name: "Lawyers & legal services", icon: Scale },
                  { name: "Consultancy", icon: BriefcaseBusiness },
                  { name: "Business & entrepreneurship", icon: Store },
                  { name: "Beauty & personal care", icon: Sparkles },
                  { name: "Any industry. Any business.", icon: Mic },
                ].map(({ name, icon: Icon }) => <li key={name} className="flex items-center gap-3 py-4 border-b border-border text-sm font-medium text-foreground"><Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />{name}</li>)}
              </ul>
              <Button asChild size="lg" className="mt-8"><Link to="/book">Book your recording session <ChevronRight aria-hidden="true" /></Link></Button>
            </div>
            {studioPhotos[1] && <figure className="m-0">
              <img src={studioPhotos[1].url} alt={studioPhotos[1].alt} width={studioPhotos[1].width} height={studioPhotos[1].height} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover rounded-lg" />
              <figcaption className="font-body text-xs text-muted-foreground mt-3">Wollongong Podcast Studio · Wollongong, Illawarra &amp; South Coast</figcaption>
            </figure>}
          </div>
        </div>
      </section>

      {/* ─── WHY SECTION ────────────────────────────────────────── */}
      <WhySection />

      {/* ─── TRUST / STATS ──────────────────────────────────────── */}
      <section className="py-16 bg-surface/50 border-y border-border/50" ref={statsRef}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-10" ref={statsHeaderRef}>
            <Reveal inView={statsHeaderInView} delay={0}>
              <span className="section-label">Network Impact</span>
            </Reveal>
            <Reveal inView={statsHeaderInView} delay={100}>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-3">
                Built for Infrastructure{" "}
                <span className="bg-gradient-to-r from-blue to-violet bg-clip-text text-transparent">
                  Professionals
                </span>
              </h2>
            </Reveal>
            <Reveal inView={statsHeaderInView} delay={200}>
              <p className="font-body text-base text-muted-foreground max-w-[640px] mx-auto leading-relaxed">
                Trusted by practitioners, developers, and decision-makers across Australia's built environment sector.
              </p>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <StatCard icon={Mic} value={12} suffix="+" label="Division Shows" triggered={statsInView} delay={0} />
            <StatCard
              icon={Headphones}
              value={50}
              suffix="K+"
              label="Total Downloads"
              triggered={statsInView}
              delay={100}
            />
            <StatCard
              icon={Users}
              value={15}
              suffix="K+"
              label="Active Listeners"
              triggered={statsInView}
              delay={200}
            />
            <StatCard
              icon={Globe2}
              value={40}
              suffix="+"
              label="Countries Reached"
              triggered={statsInView}
              delay={300}
            />
          </div>
        </div>
      </section>

      {/* ─── DIVISIONS GRID ─────────────────────────────────────── */}
      <section id="divisions" className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="mb-12" ref={divisionsHeaderRef}>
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
              <p className="font-body text-base text-muted-foreground max-w-[640px] leading-relaxed">
                Each division operates as its own independent podcast channel — a specialised voice of authority within
                its infrastructure discipline.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" ref={divisionsGridRef}>
            {gridDivisions.map((division, index) => (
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

      {/* ─── SOCIAL PROOF ───────────────────────────────────────── */}
      <SocialProofSection />

      {/* ─── LATEST EPISODES ────────────────────────────────────── */}
      <section id="episodes" className="py-20 bg-navy/60">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 gap-8 mb-12 items-start" ref={episodesHeaderRef}>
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

            <Reveal inView={episodesHeaderInView} delay={200}>
              <div className="flex flex-wrap gap-2 justify-start">
                <button
                  onClick={() => {
                    setEpisodeFilter("all");
                    setEpisodeLimit(8);
                  }}
                  className={`font-body text-xs font-medium px-3.5 py-1.5 rounded-full border transition-all ${
                    episodeFilter === "all"
                      ? "border-blue/60 text-blue bg-blue/10"
                      : "border-border/60 text-muted-foreground hover:border-blue/30 hover:text-foreground"
                  }`}
                >
                  All
                </button>
                {/* Merged Civils & Plumbing button */}
                <button
                  onClick={() => {
                    setEpisodeFilter("civils-plumbing");
                    setEpisodeLimit(8);
                  }}
                  className={`font-body text-xs font-medium px-3.5 py-1.5 rounded-full border transition-all ${
                    episodeFilter === "civils-plumbing"
                      ? "border-blue/60 text-blue bg-blue/10"
                      : "border-border/60 text-muted-foreground hover:border-blue/30 hover:text-foreground"
                  }`}
                >
                  Civils & Plumbing
                </button>
                {divisions
                  .filter((d) => !CIVILS_PLUMBING_SLUGS.includes(d.slug))
                  .map((d) => (
                    <button
                      key={d.id}
                      onClick={() => {
                        setEpisodeFilter(d.slug);
                        setEpisodeLimit(8);
                      }}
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
                  <Link to="/admin" className="text-blue hover:text-blue-glow underline">
                    Admin Portal
                  </Link>{" "}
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
      <section id="about" className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 mesh-bg pointer-events-none" />
        <div className="relative container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div ref={aboutLeftRef}>
              <Reveal inView={aboutLeftInView} delay={0}>
                <span className="section-label">About The Network</span>
              </Reveal>
              <Reveal inView={aboutLeftInView} delay={100}>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6 tracking-tight">
                  The Infrastructure <span className="text-blue">Intelligence</span> Platform
                </h2>
              </Reveal>
              <Reveal inView={aboutLeftInView} delay={180}>
                <p className="font-body text-base text-muted-foreground leading-relaxed mb-5 max-w-[600px]">
                  Vision Podcast Network brings together conversations for professionals across every discipline of the built environment.
                </p>
                <p className="font-body text-base text-muted-foreground leading-relaxed mb-8 max-w-[600px]">
                  Each of our 12 independent division shows delivers specialised expertise — from architecture and
                  surveying to advisory and legal — creating the most comprehensive infrastructure podcast network in
                  Australia.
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
                </div>
              </Reveal>
            </div>

            <div className="grid grid-cols-2 gap-3" ref={aboutRightRef}>
              {aboutCards.map((d, i) => (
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
      <section className="py-20 relative overflow-hidden" ref={ctaRef}>
        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(174_30%_7%)] via-[hsl(180_15%_5%)] to-[hsl(152_20%_7%)]" />
        <div className="absolute inset-0 mesh-bg pointer-events-none" />
        {/* Shadow hierarchy */}
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/10 blur-[120px] pointer-events-none" />
        <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-violet/10 blur-[100px] pointer-events-none" />
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent 0%, hsl(174 72% 40% / 0.4) 50%, transparent 100%)" }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-px divider-blue" />

        <div className="relative container mx-auto px-6 text-center max-w-3xl">
          <Reveal inView={ctaInView} delay={0}>
            <span className="section-label mb-6 inline-flex">
              <TrendingUp className="w-3 h-3" />
              Build Authority Through Podcasting
            </span>
          </Reveal>
          <Reveal inView={ctaInView} delay={120}>
            <h2 className="font-display text-3xl md:text-[3.25rem] font-extrabold text-foreground mt-6 mb-5 tracking-[-0.025em] leading-tight">
              Ready to Build Authority{" "}
              <span className="bg-gradient-to-r from-blue via-blue-glow to-violet bg-clip-text text-transparent">
                Through Podcasting?
              </span>
            </h2>
          </Reveal>
          <Reveal inView={ctaInView} delay={220}>
            <p className="font-body text-base md:text-lg text-muted-foreground mb-10 leading-relaxed max-w-[600px] mx-auto">
              For creators, brands and organisations ready to scale influence. Access established audience channels,
              professional production, and a media platform built for industry authority.
            </p>
          </Reveal>
          <Reveal inView={ctaInView} delay={320}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* TODO: Link this button to the chat widget once ready */}
              <button
                onClick={() => {/* chat widget trigger goes here */}}
                className="inline-flex items-center gap-2.5 gradient-blue px-9 py-4 rounded-xl font-body text-sm font-semibold text-white transition-all duration-300 shadow-[0_0_36px_hsl(217_91%_60%_/_0.45)] hover:shadow-[0_0_52px_hsl(217_91%_60%_/_0.65)] hover:-translate-y-0.5 active:translate-y-0"
              >
                Start a Conversation
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => document.getElementById("subscribe")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-body text-sm font-semibold text-foreground border border-border/80 hover:border-blue/40 hover:bg-surface transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                Subscribe to Updates
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <SubscribeSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
