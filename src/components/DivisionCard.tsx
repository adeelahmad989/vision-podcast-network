import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Division } from "@/data/divisions";

interface DivisionCardProps {
  division: Division;
  index: number;
}

const DivisionCard = ({ division, index }: DivisionCardProps) => {
  return (
    <Link
      to={`/divisions/${division.slug}`}
      className="group relative flex flex-col bg-background border border-border hover:border-ink/40 hover:shadow-[0_4px_20px_hsl(var(--ink)/0.08)] transition-all duration-200 p-8"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      {/* Index number — subtle */}
      <div className="absolute top-6 right-6 font-display text-4xl font-bold text-foreground/[0.04] select-none leading-none">
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Top rule — accent on hover */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-border group-hover:bg-ink transition-colors duration-200" />

      {/* Overline */}
      <p className="label-overline text-steel mb-4">
        Division Show
      </p>

      {/* Name */}
      <h3 className="font-display text-xl font-semibold text-foreground leading-snug mb-3 group-hover:text-ink transition-colors">
        {division.name}
      </h3>

      {/* Description */}
      <p className="font-body text-sm text-muted-foreground leading-relaxed flex-1 mb-8">
        {division.description}
      </p>

      {/* CTA */}
      <div className="flex items-center gap-2 font-body text-[11px] tracking-[0.1em] uppercase font-semibold text-ink group-hover:gap-3 transition-all">
        View Episodes
        <ArrowRight className="w-3.5 h-3.5" />
      </div>
    </Link>
  );
};

export default DivisionCard;
