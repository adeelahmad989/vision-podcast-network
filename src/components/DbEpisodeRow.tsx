import { Play, Clock, Calendar, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { DbEpisode } from "@/hooks/use-episodes";
import { divisions } from "@/data/divisions";

interface DbEpisodeRowProps {
  episode: DbEpisode;
  showDivisionTag?: boolean;
}

const DbEpisodeRow = ({ episode, showDivisionTag = true }: DbEpisodeRowProps) => {
  const division = divisions.find((d) => d.slug === episode.division_slug);

  const handlePlay = () => {
    if (episode.link_url) window.open(episode.link_url, "_blank");
    else if (episode.audio_url) window.open(episode.audio_url, "_blank");
  };

  return (
    <div className="group flex items-start gap-5 p-5 border border-border hover:border-gold/30 bg-surface hover:bg-surface-hover transition-all duration-200">
      {/* Play Button */}
      <button
        onClick={handlePlay}
        aria-label="Play episode"
        className="shrink-0 w-11 h-11 border border-gold/40 hover:border-gold flex items-center justify-center text-gold hover:bg-gold hover:text-primary-foreground transition-all duration-200 mt-0.5"
      >
        <Play className="w-4 h-4 ml-0.5" />
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {showDivisionTag && division && (
          <Link
            to={`/divisions/${division.slug}`}
            className="inline-block font-body text-[10px] tracking-[0.2em] uppercase text-gold hover:text-gold-light mb-1 transition-colors"
          >
            {division.shortName}
          </Link>
        )}
        <h4 className="font-display text-base font-semibold text-foreground group-hover:text-gold transition-colors leading-snug mb-1">
          {episode.title}
        </h4>
        {episode.excerpt && (
          <p className="font-body text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {episode.excerpt}
          </p>
        )}
        <div className="flex items-center gap-4 mt-2 flex-wrap">
          {episode.publish_date && (
            <span className="flex items-center gap-1.5 font-body text-xs text-muted-foreground/60">
              <Calendar className="w-3 h-3" />
              {new Date(episode.publish_date).toLocaleDateString("en-AU", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          )}
          {episode.duration && (
            <span className="flex items-center gap-1.5 font-body text-xs text-muted-foreground/60">
              <Clock className="w-3 h-3" />
              {episode.duration}
            </span>
          )}
          {episode.link_url && (
            <a
              href={episode.link_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-body text-xs text-muted-foreground/60 hover:text-gold transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              Listen
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default DbEpisodeRow;
