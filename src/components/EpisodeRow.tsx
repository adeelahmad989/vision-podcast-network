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
    <div className="group flex items-start gap-6 px-0 py-6 border-b border-border hover:bg-surface/60 transition-colors duration-150 -mx-0">
      {/* Play Button */}
      <button
        aria-label="Play episode"
        className="shrink-0 w-10 h-10 border border-border group-hover:border-ink flex items-center justify-center text-muted-foreground group-hover:text-ink group-hover:bg-ink-pale transition-all duration-200 mt-0.5"
      >
        <Play className="w-3.5 h-3.5 ml-0.5" />
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {showDivisionTag && division && (
          <Link
            to={`/divisions/${division.slug}`}
            className="inline-block label-overline text-ink hover:text-ink-light mb-1.5 transition-colors"
          >
            {division.shortName}
          </Link>
        )}
        <h4 className="font-display text-base font-semibold text-foreground group-hover:text-ink transition-colors leading-snug mb-1.5">
          {episode.title}
        </h4>
        <p className="font-body text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-2">
          {episode.excerpt}
        </p>
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5 font-body text-xs text-muted-foreground/60">
            <Calendar className="w-3 h-3" />
            {new Date(episode.publishDate).toLocaleDateString("en-AU", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1.5 font-body text-xs text-muted-foreground/60">
            <Clock className="w-3 h-3" />
            {episode.duration}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EpisodeRow;
