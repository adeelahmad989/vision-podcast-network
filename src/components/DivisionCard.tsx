import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import { Division } from "@/data/divisions";

interface DivisionCardProps {
  division: Division;
  index: number;
}

const DivisionCard = ({ division }: DivisionCardProps) => {
  return (
    <Link
      to={`/divisions/${division.slug}`}
      className="group relative overflow-hidden rounded-xl bg-surface shadow-card h-72 flex flex-col justify-end cursor-pointer block"
    >
      {/* Background image with zoom */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
        style={{ backgroundImage: `url(${division.image})`, transform: "scale(1.04)" }}
      />

      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[hsl(222_20%_4%)] via-[hsl(222_20%_6%_/_0.55)] to-[hsl(222_20%_6%_/_0.05)]" />

      {/* Hover darkening overlay */}
      <div className="absolute inset-0 bg-[hsl(222_20%_4%_/_0.55)] opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      {/* Top badge */}
      <div className="absolute top-4 left-4 transition-opacity duration-300 group-hover:opacity-0">
        <span className="section-label text-[10px]">Division Show</span>
      </div>

      {/* Listen Now overlay — centre of card */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
        <div className="flex flex-col items-center gap-2">
          <div className="w-14 h-14 rounded-full gradient-blue flex items-center justify-center shadow-[0_0_28px_hsl(217_91%_60%_/_0.55)] ring-2 ring-blue/30">
            <Play className="w-6 h-6 text-white fill-white translate-x-0.5" />
          </div>
          <span className="font-body text-xs font-semibold text-white tracking-widest uppercase">Listen Now</span>
        </div>
      </div>

      {/* Bottom content */}
      <div className="relative z-10 p-5 flex flex-col gap-1">
        <h3 className="font-display text-base font-bold text-foreground leading-tight tracking-tight transition-transform duration-300 group-hover:-translate-y-1">
          {division.name}
        </h3>
        <p className="font-body text-xs text-muted-foreground leading-relaxed line-clamp-2 max-h-0 opacity-0 group-hover:opacity-100 group-hover:max-h-10 transition-all duration-300 overflow-hidden">
          {division.description.slice(0, 75)}…
        </p>
      </div>
    </Link>
  );
};

export default DivisionCard;
