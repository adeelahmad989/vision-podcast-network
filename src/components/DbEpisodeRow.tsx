import { Play, Pause, Clock, Calendar, ExternalLink, ListPlus, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { DbEpisode } from "@/hooks/use-episodes";
import { divisions } from "@/data/divisions";
import { useAudio } from "@/context/AudioContext";
import { useState } from "react";

interface DbEpisodeRowProps {
  episode: DbEpisode;
  showDivisionTag?: boolean;
}

const DbEpisodeRow = ({ episode, showDivisionTag = true }: DbEpisodeRowProps) => {
  const division = divisions.find((d) => d.slug === episode.division_slug);
  const { play, addToQueue, episode: activeEpisode, queue, isPlaying, togglePlayPause } = useAudio();
  const [justQueued, setJustQueued] = useState(false);

  const isActive = activeEpisode?.id === episode.id;
  const isInQueue = queue.some((e) => e.id === episode.id);

  const audioEp = {
    id: episode.id,
    title: episode.title,
    divisionName: division?.shortName,
    audioUrl: episode.audio_url ?? "",
    thumbnail: episode.thumbnail ?? undefined,
    duration: episode.duration ?? undefined,
  };

  const handlePlay = () => {
    if (!episode.audio_url) {
      if (episode.link_url) window.open(episode.link_url, "_blank");
      return;
    }
    if (isActive) {
      togglePlayPause();
    } else {
      play(audioEp);
    }
  };

  const handleAddToQueue = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!episode.audio_url || isInQueue) return;
    addToQueue(audioEp);
    setJustQueued(true);
    setTimeout(() => setJustQueued(false), 2000);
  };

  return (
    <div
      className={`group flex items-start gap-4 p-4 rounded-xl border bg-surface hover:bg-surface-hover transition-all duration-200 ${
        isActive
          ? "border-blue/30 shadow-[0_0_12px_hsl(217_91%_60%_/_0.12)]"
          : "border-border/60 hover:border-blue/20"
      }`}
    >
      {/* Thumbnail / Play Button */}
      <button
        onClick={handlePlay}
        aria-label={isActive && isPlaying ? "Pause episode" : "Play episode"}
        className="shrink-0 relative w-16 h-16 mt-0.5 overflow-hidden rounded-xl"
      >
        {episode.thumbnail ? (
          <img
            src={episode.thumbnail}
            alt={episode.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
              (e.currentTarget.nextElementSibling as HTMLElement)?.classList.remove("hidden");
            }}
          />
        ) : null}
        {/* Fallback */}
        <div
          className={`absolute inset-0 flex items-center justify-center ${episode.thumbnail ? "hidden" : ""} ${
            isActive ? "gradient-blue" : "bg-surface border border-border/60"
          }`}
        >
          <div className={isActive ? "text-white" : "text-blue"}>
            {isActive && isPlaying ? (
              <span className="flex items-end gap-px h-4">
                <span className="w-0.5 bg-current animate-[bounce_0.6s_ease-in-out_infinite]" style={{ height: "60%" }} />
                <span className="w-0.5 bg-current animate-[bounce_0.6s_ease-in-out_0.1s_infinite]" style={{ height: "100%" }} />
                <span className="w-0.5 bg-current animate-[bounce_0.6s_ease-in-out_0.2s_infinite]" style={{ height: "40%" }} />
              </span>
            ) : isActive ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </div>
        </div>
        {/* Hover overlay on thumbnail */}
        {episode.thumbnail && (
          <div
            className={`absolute inset-0 flex items-center justify-center rounded-xl transition-opacity duration-150 ${
              isActive ? "bg-black/60 opacity-100" : "bg-black/60 opacity-0 group-hover:opacity-100"
            }`}
          >
            {isActive && isPlaying ? (
              <span className="flex items-end gap-px h-4">
                <span className="w-0.5 bg-white animate-[bounce_0.6s_ease-in-out_infinite]" style={{ height: "60%" }} />
                <span className="w-0.5 bg-white animate-[bounce_0.6s_ease-in-out_0.1s_infinite]" style={{ height: "100%" }} />
                <span className="w-0.5 bg-white animate-[bounce_0.6s_ease-in-out_0.2s_infinite]" style={{ height: "40%" }} />
              </span>
            ) : isActive ? (
              <Pause className="w-5 h-5 text-white" />
            ) : (
              <Play className="w-5 h-5 ml-0.5 text-white" />
            )}
          </div>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0 py-0.5">
        {showDivisionTag && division && (
          <Link
            to={`/divisions/${division.slug}`}
            className="inline-block font-body text-[10px] tracking-[0.18em] uppercase text-blue hover:text-blue-glow mb-1 transition-colors font-medium"
          >
            {division.shortName}
          </Link>
        )}
        <h4
          className={`font-display text-base font-semibold leading-snug mb-1 transition-colors ${
            isActive ? "text-blue" : "text-foreground group-hover:text-blue"
          }`}
        >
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
              className="flex items-center gap-1 font-body text-xs text-muted-foreground/60 hover:text-blue transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              Open
            </a>
          )}
        </div>
      </div>

      {/* Add to Queue */}
      {episode.audio_url && (
        <button
          onClick={handleAddToQueue}
          disabled={isInQueue}
          aria-label={isInQueue ? "Already in queue" : "Add to queue"}
          className={`shrink-0 mt-0.5 w-8 h-8 flex items-center justify-center rounded-lg border transition-all duration-200 opacity-0 group-hover:opacity-100 ${
            isInQueue
              ? "border-emerald-500/30 text-emerald-400 cursor-default"
              : "border-border/60 hover:border-blue/40 text-muted-foreground hover:text-blue"
          }`}
          title={isInQueue ? "In queue" : "Add to queue"}
        >
          {isInQueue ? <Check className="w-3.5 h-3.5" /> : <ListPlus className="w-3.5 h-3.5" />}
        </button>
      )}
    </div>
  );
};

export default DbEpisodeRow;
