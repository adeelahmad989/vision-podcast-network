import { Play, Clock, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { Episode, divisions } from "@/data/divisions";

interface EpisodeRowProps {
  episode: Episode;
  showDivisionTag?: boolean;
}

const EpisodeRow = ({ episode, showDivisionTag = true }: EpisodeRowProps) => {
  const division = divisions.find((d) => d.slug === episode.divisionSlug);

  return (
    <div
      className="group flex items-start gap-6 bg-background hover:bg-surface transition-colors"
      style={{ padding: "24px 0", borderBottom: "1px solid hsl(var(--border))" }}
    >
      {/* Thumbnail placeholder — 16:9 ratio, 320×180 equivalent proportioned */}
      <div
        className="shrink-0 bg-surface border border-border flex items-center justify-center relative overflow-hidden"
        style={{ width: "180px", height: "101px", minWidth: "180px" }}
      >
        <button
          aria-label="Play episode"
          className="absolute inset-0 flex items-center justify-center bg-foreground/0 group-hover:bg-foreground/5 transition-colors"
        >
          <div
            className="flex items-center justify-center bg-ink text-white rounded-full transition-transform group-hover:scale-105"
            style={{ width: "36px", height: "36px" }}
          >
            <Play className="w-3.5 h-3.5 ml-0.5" />
          </div>
        </button>
        {/* Episode number label */}
        <span
          className="absolute bottom-2 left-2 text-label bg-foreground/70 text-white px-1.5 py-0.5 rounded"
          style={{ fontSize: "10px" }}
        >
          EP
        </span>
      </div>

      {/* Text content */}
      <div className="flex-1 min-w-0">
        {showDivisionTag && division && (
          <Link
            to={`/divisions/${division.slug}`}
            className="text-label text-ink hover:text-ink-light transition-colors block mb-2"
          >
            {division.shortName}
          </Link>
        )}
        <h4
          className="font-display text-foreground group-hover:text-ink transition-colors mb-2 leading-snug"
          style={{ fontSize: "17px", fontWeight: 600, letterSpacing: "-0.01em" }}
        >
          {episode.title}
        </h4>
        <p
          className="font-body text-muted-foreground leading-relaxed line-clamp-2 mb-3"
          style={{ fontSize: "14px" }}
        >
          {episode.excerpt}
        </p>
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5 font-body text-muted-foreground" style={{ fontSize: "13px" }}>
            <Calendar className="w-3.5 h-3.5" />
            {new Date(episode.publishDate).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}
          </span>
          <span className="flex items-center gap-1.5 font-body text-muted-foreground" style={{ fontSize: "13px" }}>
            <Clock className="w-3.5 h-3.5" />
            {episode.duration}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EpisodeRow;
