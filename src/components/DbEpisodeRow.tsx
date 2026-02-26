import { Play, Clock, Calendar, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { DbEpisode } from "@/hooks/use-episodes";
import { divisions } from "@/data/divisions";
import { useAudio } from "@/context/AudioContext";

interface DbEpisodeRowProps {
  episode: DbEpisode;
  showDivisionTag?: boolean;
}

const DbEpisodeRow = ({ episode, showDivisionTag = true }: DbEpisodeRowProps) => {
  const division = divisions.find((d) => d.slug === episode.division_slug);
  const { play, episode: activeEpisode, isPlaying, togglePlayPause } = useAudio();

  const isActive = activeEpisode?.id === episode.id;

  const handlePlay = () => {
    if (!episode.audio_url) {
      // fallback: open link in new tab if no direct audio
      if (episode.link_url) window.open(episode.link_url, "_blank");
      return;
    }
    if (isActive) {
      togglePlayPause();
    } else {
      play({
        id: episode.id,
        title: episode.title,
        divisionName: division?.shortName,
        audioUrl: episode.audio_url,
        thumbnail: episode.thumbnail ?? undefined,
        duration: episode.duration ?? undefined,
      });
    }
  };

  return (
    <div className={`group flex items-start gap-5 p-5 border bg-surface hover:bg-surface-hover transition-all duration-200 ${isActive ? "border-gold/40" : "border-border hover:border-gold/30"}`}>
      {/* Play Button */}
      <button
        onClick={handlePlay}
        aria-label={isActive && isPlaying ? "Pause episode" : "Play episode"}
        className={`shrink-0 w-11 h-11 border flex items-center justify-center transition-all duration-200 mt-0.5 ${
          isActive
            ? "border-gold bg-gold text-primary-foreground"
            : "border-gold/40 hover:border-gold text-gold hover:bg-gold hover:text-primary-foreground"
        }`}
      >
        {isActive && isPlaying ? (
          // Animated bars when playing
          <span className="flex items-end gap-px h-4">
            <span className="w-0.5 bg-current animate-[bounce_0.6s_ease-in-out_infinite]" style={{ height: "60%" }} />
            <span className="w-0.5 bg-current animate-[bounce_0.6s_ease-in-out_0.1s_infinite]" style={{ height: "100%" }} />
            <span className="w-0.5 bg-current animate-[bounce_0.6s_ease-in-out_0.2s_infinite]" style={{ height: "40%" }} />
          </span>
        ) : (
          <Play className="w-4 h-4 ml-0.5" />
        )}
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
        <h4 className={`font-display text-base font-semibold leading-snug mb-1 transition-colors ${isActive ? "text-gold" : "text-foreground group-hover:text-gold"}`}>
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
              Open
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default DbEpisodeRow;
