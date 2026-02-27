import { useInView } from "@/hooks/use-in-view";
import { Quote } from "lucide-react";

const SocialProofSection = () => {
  const { ref: headRef, inView: headInView } = useInView(0.2);
  const { ref: statsRef, inView: statsInView } = useInView(0.1);
  const { ref: quoteRef, inView: quoteInView } = useInView(0.2);

  const stats = [
    { value: "40+", label: "Countries Reached" },
    { value: "12", label: "Specialist Divisions" },
    { value: "50K+", label: "Total Downloads" },
    { value: "15K+", label: "Active Listeners" },
  ];

  const placeholderLogos = [
    "Infrastructure Daily",
    "Built Environment",
    "Construct AU",
    "Civil Review",
    "Property Media",
  ];

  return (
    <section className="py-16 bg-navy/40 relative overflow-hidden border-t border-border/30">
      {/* Radial highlight */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-blue/5 blur-[120px] pointer-events-none" />

      <div className="relative container mx-auto px-6">
        {/* Audience growth stats */}
        <div className="text-center mb-12" ref={headRef}>
          <div
            style={{ opacity: headInView ? 1 : 0, transform: headInView ? "translateY(0)" : "translateY(20px)", transition: "opacity 0.65s ease 0ms, transform 0.65s ease 0ms" }}
          >
            <span className="section-label">Network Scale</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-3 tracking-tight">
              Audience{" "}
                <span className="bg-gradient-to-r from-blue to-violet bg-clip-text text-transparent">
                  Growth & Reach
                </span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-12" ref={statsRef}>
          {stats.map(({ value, label }, i) => (
            <div
              key={label}
              style={{
                opacity: statsInView ? 1 : 0,
                transform: statsInView ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 0.6s ease ${i * 80}ms, transform 0.6s ease ${i * 80}ms`,
              }}
              className="text-center py-6 px-4 rounded-2xl glass border border-border/50"
            >
              <div className="font-display text-3xl font-extrabold text-foreground mb-1">{value}</div>
              <div className="font-body text-xs text-muted-foreground tracking-wide">{label}</div>
            </div>
          ))}
        </div>

        {/* Featured On */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-border/40" />
            <span className="font-body text-xs tracking-widest uppercase text-muted-foreground/50">Featured On</span>
            <div className="h-px flex-1 bg-border/40" />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
            {placeholderLogos.map((name) => (
              <div
                key={name}
                className="px-5 py-2.5 rounded-xl border border-border/40 bg-surface/50 font-display text-xs font-semibold text-muted-foreground/50 tracking-widest uppercase"
              >
                {name}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div ref={quoteRef}>
          <div
            style={{
              opacity: quoteInView ? 1 : 0,
              transform: quoteInView ? "translateY(0)" : "translateY(28px)",
              transition: "opacity 0.7s ease 0ms, transform 0.7s ease 0ms",
            }}
            className="max-w-2xl mx-auto p-8 rounded-2xl glass border border-border/50 relative"
          >
            <div className="absolute -top-4 left-8 w-8 h-8 rounded-lg gradient-blue flex items-center justify-center shadow-[0_0_16px_hsl(217_91%_60%_/_0.3)]">
              <Quote className="w-4 h-4 text-white" />
            </div>
            <blockquote className="font-body text-base text-foreground/80 leading-relaxed italic mb-5">
              "The Vision Podcast Network delivers the kind of infrastructure intelligence that simply doesn't exist anywhere else. Every episode is an education."
            </blockquote>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full gradient-blue opacity-60" />
              <div>
                <div className="font-display text-sm font-semibold text-foreground">Senior Project Director</div>
                <div className="font-body text-xs text-muted-foreground">Major Infrastructure Firm, Australia</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
