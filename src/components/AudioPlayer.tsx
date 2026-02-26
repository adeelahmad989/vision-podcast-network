import { useEffect, useRef, useState } from "react";
import { Play, Pause, X, Volume2, VolumeX, SkipBack, SkipForward, ListMusic, Trash2, ChevronUp } from "lucide-react";

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];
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
  const {
    episode, queue, queueIndex, isPlaying, currentTime, duration, volume,
    togglePlayPause, seek, setVolume, close, playNext, playPrev, play,
    removeFromQueue, clearQueue, audioRef,
  } = useAudio();

  const prevEpisodeId = useRef<string | null>(null);
  const [showQueue, setShowQueue] = useState(false);
  const [speed, setSpeed] = useState(1);

  // Sync playback speed
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.playbackRate = speed;
  }, [speed, audioRef]);

  // When episode changes, update audio src and autoplay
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
  const hasPrev = queueIndex > 0;
  const hasNext = queueIndex < queue.length - 1;

  return (
    <>
      {/* Queue drawer */}
      {showQueue && (
        <div className="fixed bottom-[72px] right-0 w-full sm:w-96 z-50 bg-navy border border-gold/20 border-b-0 shadow-[0_-8px_40px_rgba(0,0,0,0.7)] flex flex-col max-h-[60vh]">
          {/* Queue header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0">
            <div className="flex items-center gap-2">
              <ListMusic className="w-4 h-4 text-gold" />
              <span className="font-body text-xs tracking-widest uppercase text-muted-foreground">
                Now Playing Queue
              </span>
              <span className="font-body text-xs text-muted-foreground/60 border border-border px-1.5 py-0.5">
                {queue.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {queue.length > 1 && (
                <button
                  onClick={clearQueue}
                  className="font-body text-[10px] tracking-widest uppercase text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
                  aria-label="Clear queue"
                >
                  <Trash2 className="w-3 h-3" />
                  Clear
                </button>
              )}
              <button
                onClick={() => setShowQueue(false)}
                className="w-6 h-6 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Queue list */}
          <div className="overflow-y-auto flex-1">
            {queue.map((ep, idx) => (
              <div
                key={ep.id}
                className={`flex items-center gap-3 px-4 py-3 border-b border-border/50 transition-colors cursor-pointer group ${
                  idx === queueIndex
                    ? "bg-gold/10"
                    : "hover:bg-surface-hover"
                }`}
                onClick={() => play(ep)}
              >
                {/* Position indicator */}
                <div className="shrink-0 w-5 text-center">
                  {idx === queueIndex && isPlaying ? (
                    <span className="flex items-end gap-px h-3 justify-center">
                      <span className="w-0.5 bg-gold animate-[bounce_0.6s_ease-in-out_infinite]" style={{ height: "60%" }} />
                      <span className="w-0.5 bg-gold animate-[bounce_0.6s_ease-in-out_0.1s_infinite]" style={{ height: "100%" }} />
                      <span className="w-0.5 bg-gold animate-[bounce_0.6s_ease-in-out_0.2s_infinite]" style={{ height: "40%" }} />
                    </span>
                  ) : (
                    <span className={`font-body text-xs tabular-nums ${idx === queueIndex ? "text-gold" : "text-muted-foreground/40"}`}>
                      {idx + 1}
                    </span>
                  )}
                </div>

                {/* Thumbnail */}
                {ep.thumbnail ? (
                  <img
                    src={ep.thumbnail}
                    alt={ep.title}
                    className="w-8 h-8 object-cover shrink-0 border border-border"
                  />
                ) : (
                  <div className="w-8 h-8 shrink-0 border border-gold/20 bg-surface flex items-center justify-center">
                    <span className="text-[10px]">🎙</span>
                  </div>
                )}

                {/* Info */}
                <div className="flex-1 min-w-0">
                  {ep.divisionName && (
                    <p className="font-body text-[9px] tracking-widest uppercase text-gold/80 truncate leading-none mb-0.5">
                      {ep.divisionName}
                    </p>
                  )}
                  <p className={`font-body text-xs font-medium truncate ${idx === queueIndex ? "text-gold" : "text-foreground"}`}>
                    {ep.title}
                  </p>
                  {ep.duration && (
                    <p className="font-body text-[10px] text-muted-foreground/50 mt-0.5">{ep.duration}</p>
                  )}
                </div>

                {/* Remove */}
                <button
                  onClick={(e) => { e.stopPropagation(); removeFromQueue(ep.id); }}
                  className="shrink-0 w-6 h-6 flex items-center justify-center text-muted-foreground/30 hover:text-destructive opacity-0 group-hover:opacity-100 transition-all"
                  aria-label="Remove from queue"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Player bar */}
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
          <div className="h-full bg-gold transition-none relative" style={{ width: `${progress}%` }}>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-gold opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 md:gap-4 py-3">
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
              {/* Prev */}
              <button
                onClick={playPrev}
                disabled={!hasPrev}
                className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30"
                aria-label="Previous episode"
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

              {/* Next */}
              <button
                onClick={playNext}
                disabled={!hasNext}
                className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30"
                aria-label="Next episode"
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
                type="range" min={0} max={1} step={0.05} value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-20 accent-gold cursor-pointer"
                aria-label="Volume"
              />
            </div>

            {/* Speed control */}
            <button
              onClick={() => {
                const idx = SPEEDS.indexOf(speed);
                const next = SPEEDS[(idx + 1) % SPEEDS.length];
                setSpeed(next);
              }}
              className="hidden sm:flex items-center justify-center h-7 px-2 border border-border hover:border-gold/40 text-muted-foreground hover:text-gold transition-colors shrink-0 font-body text-xs tabular-nums font-semibold"
              aria-label="Change playback speed"
              title="Playback speed"
            >
              {speed === 1 ? "1x" : `${speed}x`}
            </button>

            {/* Queue toggle */}
            <button
              onClick={() => setShowQueue((v) => !v)}
              className={`w-8 h-8 flex items-center justify-center transition-colors relative shrink-0 ${showQueue ? "text-gold" : "text-muted-foreground hover:text-foreground"}`}
              aria-label="Toggle queue"
            >
              <ListMusic className="w-4 h-4" />
              {queue.length > 1 && (
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-gold text-primary-foreground font-body text-[8px] font-bold rounded-full flex items-center justify-center leading-none">
                  {queue.length}
                </span>
              )}
            </button>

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
    </>
  );
};

export default AudioPlayer;
