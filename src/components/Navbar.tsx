import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mic2, Menu, X } from "lucide-react";
import { useState } from "react";
import EpisodeSearchBar from "@/components/EpisodeSearchBar";

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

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
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setMenuOpen(false)}>
          <div className="w-8 h-8 gradient-gold flex items-center justify-center">
            <Mic2 className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <div className="font-display font-bold text-sm tracking-widest text-foreground uppercase leading-none">
              Vision Podcast
            </div>
            <div className="font-body text-[10px] tracking-[0.2em] text-gold uppercase leading-none mt-0.5">
              Network
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => handleAnchor("divisions")} className="font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors">
            Divisions
          </button>
          <button onClick={() => handleAnchor("episodes")} className="font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors">
            Episodes
          </button>
          <button onClick={() => handleAnchor("about")} className="font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors">
            About
          </button>
          <Link to="/admin" className="font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors">
            Admin
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <EpisodeSearchBar />
          <button
            onClick={() => handleAnchor("subscribe")}
            className="gradient-gold px-4 py-2 font-body text-xs tracking-widest uppercase font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Subscribe
          </button>
          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background/98 backdrop-blur-sm">
          <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
            <button onClick={() => handleAnchor("divisions")} className="text-left font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors py-2">
              Divisions
            </button>
            <button onClick={() => handleAnchor("episodes")} className="text-left font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors py-2">
              Episodes
            </button>
            <button onClick={() => handleAnchor("about")} className="text-left font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors py-2">
              About
            </button>
            <Link to="/admin" onClick={() => setMenuOpen(false)} className="font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors py-2">
              Admin
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
