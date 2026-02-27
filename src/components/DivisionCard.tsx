import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Division } from "@/data/divisions";

interface DivisionCardProps {
  division: Division;
  index: number;
}

const DivisionCard = ({ division }: DivisionCardProps) => {
  return (
    <div className="group relative overflow-hidden bg-surface h-64 flex flex-col justify-end">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
        style={{ backgroundImage: `url(${division.image})` }}
      />
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/50 to-transparent" />
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Content */}
      <div className="relative z-10 p-6 flex flex-col items-center text-center">
        {/* Division tag */}
        <div className="font-body text-[10px] tracking-[0.2em] uppercase text-gold/80 mb-1.5">
          Independent Division Show
        </div>

        {/* Name */}
        <h3 className="font-display text-xl font-semibold text-foreground leading-snug mb-4">
          {division.name}
        </h3>

        {/* CTA */}
        <Link
          to={`/divisions/${division.slug}`}
          className="inline-flex items-center gap-2 font-body text-xs tracking-widest uppercase font-semibold text-gold hover:text-gold-light transition-colors group/link"
        >
          View Episodes
          <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default DivisionCard;
