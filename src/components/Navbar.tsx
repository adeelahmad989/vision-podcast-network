import { Link } from "react-router-dom";
import { Mic2 } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <Link to="/" className="flex items-center gap-3 group">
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

        <div className="hidden md:flex items-center gap-8">
          <Link to="/#divisions" className="font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors">
            Divisions
          </Link>
          <Link to="/#episodes" className="font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors">
            Episodes
          </Link>
          <Link to="/#about" className="font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors">
            About
          </Link>
          <Link to="/admin" className="font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors">
            Admin
          </Link>
        </div>

        <Link
          to="/#subscribe"
          className="gradient-gold px-4 py-2 font-body text-xs tracking-widest uppercase font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Subscribe
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
