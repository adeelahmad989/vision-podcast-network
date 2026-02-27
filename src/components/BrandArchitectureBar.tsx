import { Shield } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

const BrandArchitectureBar = () => {
  const { ref, inView } = useInView(0.2);

  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transition: "opacity 0.7s ease 0ms",
      }}
      className="border-y border-border/40 bg-navy-deep/60 py-5"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md gradient-blue flex items-center justify-center shadow-[0_0_10px_hsl(217_91%_60%_/_0.25)]">
              <Shield className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display text-xs font-semibold tracking-widest uppercase text-muted-foreground/70">
              Part of Vision Infrastructure Group Services
            </span>
          </div>
          <div className="hidden sm:block w-px h-5 bg-border/50" />
          <span className="font-body text-xs text-muted-foreground/50 tracking-wider">
            Enterprise-Backed Media Infrastructure
          </span>
          <div className="hidden sm:block w-px h-5 bg-border/50" />
          <a
            href="https://www.vigs.com.au"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs text-blue/70 hover:text-blue transition-colors tracking-wide"
          >
            vigs.com.au →
          </a>
        </div>
      </div>
    </div>
  );
};

export default BrandArchitectureBar;
