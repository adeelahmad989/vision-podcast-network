import { Link } from "react-router-dom";
import { ArrowRight, Headphones } from "lucide-react";
import { Division } from "@/data/divisions";

interface DivisionCardProps {
  division: Division;
  index: number;
}

const DivisionCard = ({ division, index }: DivisionCardProps) => {
  return (
    <div
      className="group relative bg-surface border border-border hover:border-gold/40 transition-all duration-300 p-6 shadow-card hover:shadow-gold flex flex-col h-full"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Number */}
      <div className="absolute top-4 right-5 font-display text-5xl font-bold text-foreground/5 select-none leading-none">
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Icon */}
      <div className="w-10 h-10 border border-gold/30 flex items-center justify-center mb-5 group-hover:border-gold/60 transition-colors">
        <Headphones className="w-4 h-4 text-gold" />
      </div>

      {/* Division tag */}
      <div className="font-body text-[10px] tracking-[0.2em] uppercase text-gold mb-2">
        Independent Division Show
      </div>

      {/* Name */}
      <h3 className="font-display text-lg font-semibold text-foreground leading-snug mb-3">
        {division.name}
      </h3>

      {/* Description */}
      <p className="font-body text-sm text-muted-foreground leading-relaxed flex-1 mb-6">
        {division.description}
      </p>

      {/* CTA */}
      <Link
        to={`/divisions/${division.slug}`}
        className="inline-flex items-center gap-2 font-body text-xs tracking-widest uppercase font-semibold text-gold hover:text-gold-light transition-colors group/link"
      >
        View Episodes
        <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
};

export default DivisionCard;
