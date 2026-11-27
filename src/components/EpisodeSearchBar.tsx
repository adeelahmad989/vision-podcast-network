import { useState, useRef, useEffect } from "react";
import { Search, X, Loader2, Clock, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { useEpisodeSearch } from "@/hooks/use-episode-search";
import { divisions } from "@/data/divisions";
import { useAudio } from "@/context/AudioContext";
import { Play, Pause } from "lucide-react";

const EpisodeSearchBar = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { results, loading } = useEpisodeSearch(query);
  const { play, episode: activeEpisode, isPlaying, togglePlayPause } = useAudio();

  // Open search on "/" key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA"].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        setOpen(true);
        setTimeout(() => inputRef.current?.focus(), 50);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleOpen = () => {
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handlePlay = (ep: typeof results[0]) => {
    const division = divisions.find((d) => d.slug === ep.division_slug);
    const audioEp = {
      id: ep.id,
      title: ep.title,
      divisionName: division?.shortName,
      audioUrl: ep.audio_url ?? "",
      thumbnail: ep.thumbnail ?? undefined,
      duration: ep.duration ?? undefined,
    };
    if (activeEpisode?.id === ep.id) {
      togglePlayPause();
    } else {
      play(audioEp);
    }
  };

  const showDropdown = open && query.trim().length >= 2;

  return (
    <div ref={containerRef} className="relative">
      {/* Collapsed trigger */}
      {!open && (
        <button
          onClick={handleOpen}
          aria-label="Search episodes"
          className="flex items-center gap-2 border border-border bg-surface hover:border-gold/40 px-3 py-1.5 text-muted-foreground hover:text-gold transition-colors"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden lg:inline font-body text-xs tracking-widest uppercase">Search</span>
          <kbd className="hidden lg:inline font-body text-[10px] text-muted-foreground/50 border border-border px-1">/</kbd>
        </button>
      )}

      {/* Expanded input */}
      {open && (
        <div className="flex items-center gap-2 border border-gold/50 bg-background px-3 py-1.5 min-w-[260px] md:min-w-[360px]">
          {loading ? (
            <Loader2 className="w-3.5 h-3.5 text-gold animate-spin shrink-0" />
          ) : (
            <Search className="w-3.5 h-3.5 text-gold shrink-0" />
          )}
          <input
            ref={inputRef}
            type="search"
            aria-label="Search episodes"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search episodes…"
            className="flex-1 bg-transparent font-body text-sm text-foreground placeholder:text-muted-foreground/50 outline-none"
          />
          <button
            onClick={() => { setOpen(false); setQuery(""); }}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Results dropdown */}
      {showDropdown && (
        <div className="absolute top-full right-0 mt-1 w-[420px] max-w-[95vw] bg-background border border-border shadow-2xl z-[100] max-h-[480px] overflow-y-auto">
          {results.length === 0 && !loading && (
            <div className="p-6 text-center font-body text-sm text-muted-foreground">
              No episodes found for "<span className="text-foreground">{query}</span>"
            </div>
          )}
          {results.length > 0 && (
            <>
              <div className="px-4 py-2.5 border-b border-border flex items-center justify-between">
                <span className="font-body text-[10px] tracking-widest uppercase text-muted-foreground">
                  {results.length} result{results.length !== 1 ? "s" : ""}
                </span>
              </div>
              <div className="divide-y divide-border">
                {results.map((ep) => {
                  const division = divisions.find((d) => d.slug === ep.division_slug);
                  const isActive = activeEpisode?.id === ep.id;
                  return (
                    <div key={ep.id} className="flex items-start gap-3 p-3 hover:bg-surface transition-colors group">
                      {/* Thumbnail / play */}
                      <button
                        onClick={() => handlePlay(ep)}
                        className="shrink-0 w-12 h-12 relative overflow-hidden"
                      >
                        {ep.thumbnail ? (
                          <img src={ep.thumbnail} alt={ep.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                        ) : (
                          <div className={`w-full h-full flex items-center justify-center ${isActive ? "bg-gold" : "bg-surface border border-gold/30"}`}>
                            <Play className={`w-4 h-4 ml-0.5 ${isActive ? "text-primary-foreground" : "text-gold"}`} />
                          </div>
                        )}
                        {ep.thumbnail && (
                          <div className={`absolute inset-0 flex items-center justify-center bg-black/50 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"} transition-opacity`}>
                            {isActive && isPlaying ? (
                              <Pause className="w-4 h-4 text-white" />
                            ) : (
                              <Play className="w-4 h-4 ml-0.5 text-white" />
                            )}
                          </div>
                        )}
                      </button>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        {division && (
                          <Link
                            to={`/divisions/${division.slug}`}
                            onClick={() => { setOpen(false); setQuery(""); }}
                            className="font-body text-[10px] tracking-[0.15em] uppercase text-gold hover:text-gold-light transition-colors"
                          >
                            {division.shortName}
                          </Link>
                        )}
                        <p className={`font-body text-sm leading-snug line-clamp-2 mt-0.5 ${isActive ? "text-gold" : "text-foreground"}`}>
                          {ep.title}
                        </p>
                        <div className="flex items-center gap-3 mt-1">
                          {ep.publish_date && (
                            <span className="flex items-center gap-1 font-body text-[10px] text-muted-foreground/60">
                              <Calendar className="w-2.5 h-2.5" />
                              {new Date(ep.publish_date).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}
                            </span>
                          )}
                          {ep.duration && (
                            <span className="flex items-center gap-1 font-body text-[10px] text-muted-foreground/60">
                              <Clock className="w-2.5 h-2.5" />
                              {ep.duration}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default EpisodeSearchBar;
