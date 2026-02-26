import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Divisions",       href: "/#divisions" },
  { label: "Latest Episodes", href: "/#episodes"  },
  { label: "About",           href: "/#about"     },
];

const Navbar = () => {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-background transition-shadow duration-200"
      style={{ borderBottom: "1px solid hsl(var(--border))", boxShadow: scrolled ? "0 2px 8px rgba(0,0,0,0.06)" : "none" }}
    >
      <div className="container mx-auto">
        <div className="flex items-center justify-between" style={{ height: "72px" }}>

          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none shrink-0">
            <span
              className="font-display font-semibold text-foreground"
              style={{ fontSize: "15px", letterSpacing: "-0.01em" }}
            >
              Vision Podcast Network
            </span>
            <span
              className="text-label text-muted-foreground mt-0.5"
              style={{ fontSize: "10px" }}
            >
              Powered by Vision Infrastructure Group Services
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="font-body text-muted-foreground hover:text-foreground transition-colors px-4 py-2 rounded"
                style={{ fontSize: "14px", fontWeight: 500 }}
              >
                {item.label}
              </Link>
            ))}
            <div className="w-px h-5 bg-border mx-2" />
            <Link to="/#subscribe" className="btn-primary" style={{ padding: "10px 20px", fontSize: "13px" }}>
              Subscribe
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-foreground rounded hover:bg-surface transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background border-t border-border">
          {[...NAV_LINKS, { label: "Subscribe", href: "/#subscribe" }].map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={() => setMobileOpen(false)}
              className="block font-body text-foreground hover:text-ink hover:bg-surface transition-colors px-6 py-4 border-b border-border"
              style={{ fontSize: "14px", fontWeight: 500 }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
