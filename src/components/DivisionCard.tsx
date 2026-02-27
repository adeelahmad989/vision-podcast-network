import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import { Division } from "@/data/divisions";

interface DivisionCardProps {
  division: Division;
  index: number;
}

const DivisionCard = ({ division }: DivisionCardProps) => {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-surface shadow-card card-hover h-72 flex flex-col justify-end cursor-pointer">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
        style={{ backgroundImage: `url(${division.image})`, transform: "scale(1.02)" }}
      />
      {/* Layered gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[hsl(222_20%_6%)] via-[hsl(222_20%_6%_/_0.6)] to-[hsl(222_20%_6%_/_0.1)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[hsl(222_20%_6%_/_0.8)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Top badge */}
      <div className="absolute top-4 left-4">
        <span className="section-label text-[10px]">Division Show</span>
      </div>

      {/* Content */}
      <div className="relative z-10 p-5 flex flex-col items-center text-center gap-3">
        <h3 className="font-display text-lg font-bold text-foreground leading-tight tracking-tight">
          {division.name}
        </h3>
        <p className="font-body text-xs text-muted-foreground leading-relaxed line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-10">
          {division.description.slice(0, 70)}…
        </p>

        {/* CTA */}
        <Link
          to={`/divisions/${division.slug}`}
          className="inline-flex items-center gap-2 gradient-blue px-4 py-2 rounded-lg font-body text-xs font-semibold text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-[0_0_12px_hsl(217_91%_60%_/_0.3)]"
          onClick={(e) => e.stopPropagation()}
        >
          <Play className="w-3 h-3" />
          View Episodes
          <ArrowRight className="w-3 h-3" />
        </Link>

        {/* Static link always visible */}
        <Link
          to={`/divisions/${division.slug}`}
          className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-blue hover:text-blue-glow transition-colors group-hover:opacity-0 group-hover:pointer-events-none"
        >
          View Episodes
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
};

export default DivisionCard;
