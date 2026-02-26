import { useEffect, useRef } from "react";
import { Play, Pause, X, Volume2, VolumeX, SkipBack, SkipForward } from "lucide-react";
import { useAudio } from "@/context/AudioContext";

function formatTime(s: number) {
  if (!s || isNaN(s)) return "0:00";
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  return `${m}:${String(sec).padStart(2, "0")}`;
}

const AudioPlayer = () => {
  const { episode, isPlaying, currentTime, duration, volume, togglePlayPause, seek, setVolume, close, audioRef } = useAudio();
  const prevEpisodeId = useRef<string | null>(null);

  // When a new episode is loaded, set the src and autoplay
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !episode) return;
    if (episode.id !== prevEpisodeId.current) {
      prevEpisodeId.current = episode.id;
      audio.src = episode.audioUrl;
      audio.play().catch(() => {});
    }
  }, [episode, audioRef]);

  if (!episode) return null;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-navy border-t border-gold/20 shadow-[0_-4px_32px_rgba(0,0,0,0.6)]">
      {/* Progress bar */}
      <div
        className="h-0.5 bg-border cursor-pointer group relative"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const pct = (e.clientX - rect.left) / rect.width;
          seek(pct * duration);
        }}
      >
        <div
          className="h-full bg-gold transition-none relative"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-gold opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center gap-3 md:gap-5 py-3">
          {/* Thumbnail */}
          {episode.thumbnail ? (
            <img
              src={episode.thumbnail}
              alt={episode.title}
              className="hidden sm:block w-10 h-10 object-cover shrink-0 border border-border"
            />
          ) : (
            <div className="hidden sm:flex w-10 h-10 shrink-0 border border-gold/20 items-center justify-center bg-surface">
              <span className="text-gold text-base">🎙</span>
            </div>
          )}

          {/* Episode info */}
          <div className="flex-1 min-w-0">
            {episode.divisionName && (
              <p className="font-body text-[10px] tracking-widest uppercase text-gold truncate leading-none mb-0.5">
                {episode.divisionName}
              </p>
            )}
            <p className="font-display text-sm font-semibold text-foreground truncate leading-snug">
              {episode.title}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1 md:gap-2 shrink-0">
            {/* Skip back 15s */}
            <button
              onClick={() => seek(Math.max(0, currentTime - 15))}
              className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Skip back 15 seconds"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            {/* Play/Pause */}
            <button
              onClick={togglePlayPause}
              className="w-10 h-10 flex items-center justify-center border border-gold/50 hover:border-gold hover:bg-gold hover:text-primary-foreground text-gold transition-all"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>

            {/* Skip forward 30s */}
            <button
              onClick={() => seek(Math.min(duration, currentTime + 30))}
              className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Skip forward 30 seconds"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          {/* Time */}
          <div className="hidden md:flex items-center gap-1 font-body text-xs text-muted-foreground tabular-nums shrink-0 w-24 justify-center">
            <span>{formatTime(currentTime)}</span>
            <span className="text-muted-foreground/40">/</span>
            <span>{formatTime(duration)}</span>
          </div>

          {/* Volume */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              onClick={() => setVolume(volume > 0 ? 0 : 1)}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle mute"
            >
              {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 accent-gold cursor-pointer"
              aria-label="Volume"
            />
          </div>

          {/* Close */}
          <button
            onClick={close}
            className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors shrink-0"
            aria-label="Close player"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;
