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
      className="group flex flex-col bg-background border border-border hover:border-ink transition-colors duration-150"
      style={{ padding: "24px", minHeight: "200px" }}
    >
      {/* Index + overline */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-label text-muted-foreground">Division Show</span>
        <span
          className="font-display text-foreground select-none"
          style={{ fontSize: "13px", fontWeight: 500, opacity: 0.2 }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Name */}
      <h3
        className="font-display text-foreground group-hover:text-ink transition-colors mb-3"
        style={{ fontSize: "20px", fontWeight: 600, lineHeight: "1.2", letterSpacing: "-0.015em" }}
      >
        {division.name}
      </h3>

      {/* Description */}
      <p
        className="font-body text-muted-foreground leading-relaxed flex-1 mb-6"
        style={{ fontSize: "14px", lineHeight: "1.55" }}
      >
        {division.description}
      </p>

      {/* CTA */}
      <div
        className="flex items-center gap-2 text-ink font-body group-hover:gap-3 transition-all"
        style={{ fontSize: "13px", fontWeight: 500 }}
      >
        View Episodes
        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
      </div>
    </Link>
  );
};

export default DivisionCard;
