import { useEffect, useRef, useState } from "react";
import {
  Play, Pause, X, Volume2, VolumeX,
  SkipBack, SkipForward, ListMusic, Trash2,
  ChevronDown, Radio,
} from "lucide-react";
import { useAudio } from "@/context/AudioContext";

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

function formatTime(s: number) {
  if (!s || isNaN(s)) return "0:00";
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  return `${m}:${String(sec).padStart(2, "0")}`;
}

/* ── Waveform animation for "now playing" indicator ─────── */
const WaveIcon = () => (
  <span className="flex items-end gap-[2px] h-3.5 shrink-0">
    {[60, 100, 40, 80, 55].map((h, i) => (
      <span
        key={i}
        className="w-[2px] rounded-full bg-blue"
        style={{
          height: `${h}%`,
          animation: `bounce 0.${6 + i}s ease-in-out infinite alternate`,
          animationDelay: `${i * 0.1}s`,
        }}
      />
    ))}
  </span>
);

const AudioPlayer = () => {
  const {
    episode, queue, queueIndex, isPlaying,
    currentTime, duration, volume,
    togglePlayPause, seek, setVolume, close,
    playNext, playPrev, play, removeFromQueue, clearQueue, audioRef,
  } = useAudio();

  const prevEpisodeId = useRef<string | null>(null);
  const scrubberRef = useRef<HTMLDivElement>(null);
  const [showQueue, setShowQueue] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [dragProgress, setDragProgress] = useState(0);
  const [entered, setEntered] = useState(false);

  // Playback rate sync
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.playbackRate = speed;
  }, [speed, audioRef]);

  // Episode change → autoplay
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !episode) return;
    if (episode.id !== prevEpisodeId.current) {
      prevEpisodeId.current = episode.id;
      audio.src = episode.audioUrl;
      audio.play().catch(() => {});
    }
  }, [episode, audioRef]);

  // Slide-in on mount
  useEffect(() => {
    if (episode) setTimeout(() => setEntered(true), 20);
    else setEntered(false);
  }, [!!episode]);

  if (!episode) return null;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const displayProgress = isDragging ? dragProgress : progress;
  const hasPrev = queueIndex > 0;
  const hasNext = queueIndex < queue.length - 1;

  // Scrubber helpers
  const getProgressFromEvent = (e: React.MouseEvent | MouseEvent) => {
    const el = scrubberRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    return Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  };

  const handleScrubStart = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragProgress(getProgressFromEvent(e) * 100);
    const onMove = (ev: MouseEvent) => setDragProgress(getProgressFromEvent(ev) * 100);
    const onUp = (ev: MouseEvent) => {
      const pct = getProgressFromEvent(ev);
      seek(pct * duration);
      setIsDragging(false);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const handleSpeedCycle = () => {
    const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
    setSpeed(next);
  };

  return (
    <>
      {/* ── Queue drawer ──────────────────────────────────────── */}
      {showQueue && (
        <div
          className="fixed z-40 bottom-[76px] right-4 w-full max-w-sm rounded-2xl overflow-hidden border border-border/60 shadow-[0_-8px_48px_hsl(222_20%_3%_/_0.8)]"
          style={{ background: "hsl(222 18% 9% / 0.97)", backdropFilter: "blur(24px)" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-border/50">
            <div className="flex items-center gap-2.5">
              <ListMusic className="w-3.5 h-3.5 text-blue" />
              <span className="font-body text-xs font-semibold tracking-widest uppercase text-foreground/80">
                Queue
              </span>
              <span className="font-body text-[10px] font-bold text-blue bg-blue/10 border border-blue/20 px-1.5 py-0.5 rounded-full">
                {queue.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {queue.length > 1 && (
                <button
                  onClick={clearQueue}
                  className="font-body text-[10px] tracking-widest uppercase text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1.5 px-2 py-1 rounded-lg hover:bg-destructive/5"
                >
                  <Trash2 className="w-3 h-3" />
                  Clear
                </button>
              )}
              <button
                onClick={() => setShowQueue(false)}
                className="w-7 h-7 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface transition-all"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Queue list */}
          <div className="overflow-y-auto max-h-72">
            {queue.map((ep, idx) => (
              <div
                key={ep.id}
                onClick={() => play(ep)}
                className={`flex items-center gap-3 px-4 py-3 border-b border-border/30 cursor-pointer group transition-colors ${
                  idx === queueIndex ? "bg-blue/8" : "hover:bg-surface/60"
                }`}
              >
                {/* Position / wave */}
                <div className="shrink-0 w-5 flex justify-center">
                  {idx === queueIndex && isPlaying ? (
                    <WaveIcon />
                  ) : (
                    <span className={`font-body text-xs tabular-nums ${idx === queueIndex ? "text-blue" : "text-muted-foreground/40"}`}>
                      {idx + 1}
                    </span>
                  )}
                </div>

                {/* Thumbnail */}
                {ep.thumbnail ? (
                  <img src={ep.thumbnail} alt={ep.title} className="w-8 h-8 object-cover shrink-0 rounded-lg border border-border/40" />
                ) : (
                  <div className="w-8 h-8 shrink-0 rounded-lg border border-border/40 bg-surface flex items-center justify-center">
                    <Radio className="w-3.5 h-3.5 text-blue/60" />
                  </div>
                )}

                {/* Info */}
                <div className="flex-1 min-w-0">
                  {ep.divisionName && (
                    <p className="font-body text-[9px] tracking-widest uppercase text-blue/70 truncate leading-none mb-0.5">
                      {ep.divisionName}
                    </p>
                  )}
                  <p className={`font-body text-xs font-semibold truncate ${idx === queueIndex ? "text-blue" : "text-foreground"}`}>
                    {ep.title}
                  </p>
                  {ep.duration && (
                    <p className="font-body text-[10px] text-muted-foreground/50 mt-0.5">{ep.duration}</p>
                  )}
                </div>

                {/* Remove */}
                <button
                  onClick={(e) => { e.stopPropagation(); removeFromQueue(ep.id); }}
                  className="shrink-0 w-6 h-6 flex items-center justify-center rounded-lg text-muted-foreground/30 hover:text-destructive opacity-0 group-hover:opacity-100 transition-all"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Player bar ────────────────────────────────────────── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 transition-transform duration-500 ease-out"
        style={{ transform: entered ? "translateY(0)" : "translateY(100%)" }}
      >
        {/* Scrubber track */}
        <div
          ref={scrubberRef}
          onMouseDown={handleScrubStart}
          className="relative h-1 cursor-pointer group"
          style={{ background: "hsl(222 15% 16%)" }}
        >
          {/* Filled */}
          <div
            className="absolute left-0 top-0 h-full transition-none"
            style={{
              width: `${displayProgress}%`,
              background: "linear-gradient(90deg, hsl(217 91% 60%), hsl(262 83% 64%))",
            }}
          />
          {/* Thumb */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 border-blue bg-background shadow-[0_0_8px_hsl(217_91%_60%_/_0.6)] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
            style={{ left: `calc(${displayProgress}% - 7px)` }}
          />
          {/* Time tooltip on hover */}
          <div
            className="absolute -top-7 -translate-x-1/2 bg-surface border border-border/60 rounded-md px-2 py-0.5 font-body text-[10px] text-foreground opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
            style={{ left: `${displayProgress}%` }}
          >
            {formatTime((displayProgress / 100) * duration)}
          </div>
        </div>

        {/* Main bar */}
        <div
          className="border-t border-border/40"
          style={{
            background: "hsl(222 18% 8% / 0.97)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
          }}
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center gap-3 md:gap-4 h-[68px]">

              {/* Thumbnail */}
              <div className="shrink-0 hidden sm:block">
                {episode.thumbnail ? (
                  <img
                    src={episode.thumbnail}
                    alt={episode.title}
                    className="w-10 h-10 object-cover rounded-lg border border-border/40"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-lg border border-border/40 bg-surface flex items-center justify-center shadow-[0_0_12px_hsl(217_91%_60%_/_0.15)]"
                    style={{ background: "linear-gradient(135deg, hsl(217 91% 60% / 0.15), hsl(262 83% 64% / 0.1))" }}
                  >
                    <Radio className="w-4 h-4 text-blue" />
                  </div>
                )}
              </div>

              {/* Episode info */}
              <div className="flex-1 min-w-0">
                {episode.divisionName && (
                  <p className="font-body text-[9px] tracking-[0.18em] uppercase text-blue font-semibold truncate leading-none mb-0.5">
                    {episode.divisionName}
                  </p>
                )}
                <p className="font-display text-sm font-bold text-foreground truncate leading-snug">
                  {episode.title}
                </p>
              </div>

              {/* Transport controls */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={playPrev}
                  disabled={!hasPrev}
                  aria-label="Previous"
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface transition-all disabled:opacity-25"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                {/* Play/Pause — glowing primary CTA */}
                <button
                  onClick={togglePlayPause}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  className="w-10 h-10 flex items-center justify-center rounded-xl font-semibold text-white transition-all hover:scale-105 active:scale-95"
                  style={{
                    background: "linear-gradient(135deg, hsl(217 91% 60%), hsl(262 83% 64%))",
                    boxShadow: isPlaying
                      ? "0 0 20px hsl(217 91% 60% / 0.5), 0 0 40px hsl(217 91% 60% / 0.2)"
                      : "0 0 12px hsl(217 91% 60% / 0.3)",
                  }}
                >
                  {isPlaying
                    ? <Pause className="w-4 h-4" />
                    : <Play className="w-4 h-4 ml-0.5" />}
                </button>

                <button
                  onClick={playNext}
                  disabled={!hasNext}
                  aria-label="Next"
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface transition-all disabled:opacity-25"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Time display */}
              <div className="hidden md:flex items-center gap-1 font-body text-xs text-muted-foreground tabular-nums shrink-0 w-24 justify-center">
                <span className="text-foreground/80">{formatTime(currentTime)}</span>
                <span className="text-muted-foreground/30">/</span>
                <span>{formatTime(duration)}</span>
              </div>

              {/* Volume */}
              <div className="hidden lg:flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setVolume(volume > 0 ? 0 : 1)}
                  aria-label="Toggle mute"
                  className="w-7 h-7 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface transition-all"
                >
                  {volume === 0
                    ? <VolumeX className="w-3.5 h-3.5" />
                    : <Volume2 className="w-3.5 h-3.5" />}
                </button>
                <div className="relative w-20 h-1 rounded-full cursor-pointer group/vol bg-border/60"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setVolume(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
                  }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${volume * 100}%`,
                      background: "linear-gradient(90deg, hsl(217 91% 60%), hsl(262 83% 64%))",
                    }}
                  />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-foreground border border-blue/40 shadow-sm opacity-0 group-hover/vol:opacity-100 transition-opacity pointer-events-none"
                    style={{ left: `calc(${volume * 100}% - 6px)` }}
                  />
                </div>
              </div>

              {/* Speed */}
              <button
                onClick={handleSpeedCycle}
                aria-label="Playback speed"
                className="hidden sm:flex items-center justify-center h-7 min-w-[2.5rem] px-2 rounded-lg font-body text-xs font-bold tabular-nums transition-all border border-border/50 hover:border-blue/30 text-muted-foreground hover:text-blue hover:bg-blue/5"
              >
                {speed === 1 ? "1×" : `${speed}×`}
              </button>

              {/* Queue toggle */}
              <button
                onClick={() => setShowQueue((v) => !v)}
                aria-label="Toggle queue"
                className={`relative w-8 h-8 flex items-center justify-center rounded-lg transition-all ${
                  showQueue
                    ? "text-blue bg-blue/10 border border-blue/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-surface"
                }`}
              >
                <ListMusic className="w-4 h-4" />
                {queue.length > 1 && (
                  <span
                    className="absolute -top-1 -right-1 w-3.5 h-3.5 flex items-center justify-center rounded-full font-body text-[8px] font-bold text-white leading-none"
                    style={{ background: "linear-gradient(135deg, hsl(217 91% 60%), hsl(262 83% 64%))" }}
                  >
                    {queue.length}
                  </span>
                )}
              </button>

              {/* Close */}
              <button
                onClick={close}
                aria-label="Close player"
                className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AudioPlayer;
