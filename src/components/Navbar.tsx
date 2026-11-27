import { Link, useNavigate, useLocation } from "react-router-dom";
import { Radio, Menu, X, Pause, Play } from "lucide-react";
import { useState, useEffect } from "react";
import EpisodeSearchBar from "@/components/EpisodeSearchBar";
import { useAudio } from "@/context/AudioContext";
import { Button } from "@/components/ui/button";

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { episode, isPlaying, togglePlayPause } = useAudio();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnchor = (id: string) => {
    setMenuOpen(false);
    if (location.pathname === "/") {
      scrollToSection(id);
    } else {
      navigate("/");
      setTimeout(() => scrollToSection(id), 100);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/60 bg-background/90 backdrop-blur-xl shadow-[0_1px_0_hsl(222_15%_16%_/_0.4)]"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-18 px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setMenuOpen(false)}>
          <div className="relative w-9 h-9 gradient-blue rounded-lg flex items-center justify-center shadow-[0_0_16px_hsl(217_91%_60%_/_0.4)] group-hover:shadow-[0_0_24px_hsl(217_91%_60%_/_0.6)] transition-shadow">
            <Radio className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <div className="font-display font-bold text-sm tracking-tight text-foreground leading-none">
              Wollongong Podcast
            </div>
            <div className="font-body text-[10px] tracking-[0.18em] text-blue uppercase leading-none mt-0.5 opacity-80">
              Studio
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden xl:flex items-center gap-1">
          {[
            { label: "Divisions", id: "divisions" },
            { label: "Episodes", id: "episodes" },
            { label: "About", id: "about" },
          ].map(({ label, id }) => (
            <button
              key={id}
              onClick={() => handleAnchor(id)}
              className="font-body text-sm font-medium text-muted-foreground hover:text-foreground px-4 py-2 rounded-lg hover:bg-surface transition-all duration-200"
            >
              {label}
            </button>
          ))}
          <Button asChild variant="ghost" className="px-3 font-body text-sm">
            <Link to="/studio-hire" onClick={() => setMenuOpen(false)}>Studio Hire</Link>
          </Button>
          <Button asChild className="px-4 font-body text-sm gradient-blue">
            <Link to="/book" onClick={() => setMenuOpen(false)}>Book a Podcast Room Now</Link>
          </Button>
        </div>

        {/* Now Playing mini bar */}
        <div
          className={`hidden 2xl:flex items-center gap-3 px-4 py-2 rounded-xl border border-border/50 bg-surface/60 backdrop-blur-sm overflow-hidden transition-all duration-500 ease-out ${
            episode ? "max-w-[260px] opacity-100" : "max-w-0 opacity-0 px-0 border-transparent"
          }`}
          style={{ minWidth: episode ? undefined : 0 }}
        >
          {episode && (
            <>
              <div className="relative shrink-0">
                {episode.thumbnail ? (
                  <img src={episode.thumbnail} alt="" className="w-7 h-7 rounded-md object-cover" />
                ) : (
                  <div className="w-7 h-7 rounded-md gradient-blue" />
                )}
                {isPlaying && (
                  <div className="absolute inset-0 rounded-md bg-background/60 flex items-end justify-center gap-[2px] pb-1">
                    {[40, 70, 55, 85, 45].map((h, i) => (
                      <span
                        key={i}
                        className="w-[2px] rounded-full bg-blue"
                        style={{
                          height: `${h}%`,
                          animation: `waveBar 0.${7 + i}s ease-in-out infinite alternate`,
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
              <span className="font-body text-xs text-foreground truncate flex-1 leading-tight">
                {episode.title}
              </span>
              <button
                onClick={togglePlayPause}
                className="shrink-0 w-6 h-6 rounded-full gradient-blue flex items-center justify-center shadow-[0_0_8px_hsl(217_91%_60%_/_0.4)] hover:opacity-90 transition-opacity"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying
                  ? <Pause className="w-3 h-3 text-white" fill="white" />
                  : <Play  className="w-3 h-3 text-white" fill="white" />
                }
              </button>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          <EpisodeSearchBar />
          <button
            onClick={() => handleAnchor("subscribe")}
            className="hidden sm:inline-flex items-center gradient-blue px-5 py-2.5 rounded-lg font-body text-sm font-semibold text-white hover:opacity-90 transition-opacity shadow-[0_0_16px_hsl(217_91%_60%_/_0.3)] hover:shadow-[0_0_24px_hsl(217_91%_60%_/_0.5)]"
          >
            Subscribe
          </button>
          <button
            className="xl:hidden p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-surface"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="xl:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl">
          <div className="container mx-auto px-6 py-5 flex flex-col gap-1">
            {[
              { label: "Divisions", id: "divisions" },
              { label: "Episodes", id: "episodes" },
              { label: "About", id: "about" },
            ].map(({ label, id }) => (
              <button
                key={id}
                onClick={() => handleAnchor(id)}
                className="text-left font-body text-sm font-medium text-muted-foreground hover:text-foreground px-3 py-3 rounded-lg hover:bg-surface transition-all"
              >
                {label}
              </button>
            ))}
            <Button asChild variant="ghost" className="justify-start px-3 font-body">
              <Link to="/studio-hire" onClick={() => setMenuOpen(false)}>Studio Hire</Link>
            </Button>
            <Button asChild className="mt-2 gradient-blue font-body">
              <Link to="/book" onClick={() => setMenuOpen(false)}>Book a Podcast Room Now</Link>
            </Button>
            <button
              onClick={() => handleAnchor("subscribe")}
              className="mt-2 gradient-blue px-5 py-3 rounded-lg font-body text-sm font-semibold text-white hover:opacity-90 transition-opacity text-center"
            >
              Subscribe
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
