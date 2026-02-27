import { Mic, Globe2, TrendingUp } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

const features = [
  {
    icon: Mic,
    title: "Network-Level Production Standards",
    body: "Every division show is built to broadcast-grade standards — consistent audio quality, professional structure, and industry-credible delivery across all 12 channels.",
  },
  {
    icon: Globe2,
    title: "Global Distribution Infrastructure",
    body: "Published simultaneously across Spotify, Apple Podcasts, YouTube, and RSS — reaching professionals in 40+ countries through established distribution pipelines.",
  },
  {
    icon: TrendingUp,
    title: "Growth & Monetisation Strategy",
    body: "Built-in audience development, sponsor integration, and strategic partnerships designed to generate measurable authority and long-term commercial value.",
  },
];

const WhySection = () => {
  const { ref, inView } = useInView(0.1);

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />
      {/* Radial highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-blue/5 blur-[120px] pointer-events-none" />

      <div className="relative container mx-auto px-6">
        {/* Header */}
        <div
          className="text-center mb-10"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.65s ease 0ms, transform 0.65s ease 0ms",
          }}
        >
          <span className="section-label">Strategic Positioning</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-3 tracking-tight">
            Why{" "}
            <span className="bg-gradient-to-r from-blue to-violet bg-clip-text text-transparent">
              Vision Podcast Network?
            </span>
          </h2>
          <p className="font-body text-base text-muted-foreground max-w-[640px] mx-auto leading-relaxed">
            Infrastructure-specific media built for professionals who require substance over noise.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto" ref={ref}>
          {features.map(({ icon: Icon, title, body }, i) => (
            <div
              key={title}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(32px)",
                transition: `opacity 0.65s ease ${i * 120}ms, transform 0.65s ease ${i * 120}ms`,
              }}
              className="group relative p-6 rounded-2xl glass border border-border/50 hover:border-blue/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_32px_hsl(217_91%_60%_/_0.12)]"
            >
              {/* Subtle inner glow on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-blue/0 to-blue/0 group-hover:from-blue/5 group-hover:to-transparent transition-all duration-300 pointer-events-none" />

              <div className="w-11 h-11 rounded-xl gradient-blue flex items-center justify-center mb-5 shadow-[0_0_20px_hsl(217_91%_60%_/_0.25)]">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-display text-base font-bold text-foreground mb-3 leading-snug tracking-tight">
                {title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;
