import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHomepage = location.pathname === "/";

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/98 backdrop-blur-sm border-b border-border shadow-[0_1px_0_0_hsl(var(--border))]"
          : isHomepage
          ? "bg-transparent"
          : "bg-background/98 backdrop-blur-sm border-b border-border"
      }`}
    >
      {/* Top rule — accent */}
      <div className="h-[2px] bg-ink w-full" />

      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-[60px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-4 group shrink-0">
            <div className={`flex flex-col ${scrolled || !isHomepage ? "" : "text-foreground"}`}>
              <span
                className={`font-display font-bold text-sm tracking-[0.12em] uppercase leading-none transition-colors ${
                  scrolled || !isHomepage ? "text-foreground" : "text-white"
                }`}
              >
                Vision Podcast Network
              </span>
              <span
                className={`font-body text-[9px] tracking-[0.25em] uppercase mt-0.5 transition-colors ${
                  scrolled || !isHomepage ? "text-ink" : "text-white/60"
                }`}
              >
                Powered by Vision Infrastructure Group Services
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-0">
            {[
              { label: "Divisions", href: "/#divisions" },
              { label: "Latest Episodes", href: "/#episodes" },
              { label: "About", href: "/#about" },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={`font-body text-[11px] tracking-[0.1em] uppercase px-5 py-2 transition-colors border-b-2 border-transparent hover:border-ink ${
                  scrolled || !isHomepage
                    ? "text-muted-foreground hover:text-foreground"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/#subscribe"
              className={`ml-4 font-body text-[11px] tracking-[0.1em] uppercase px-5 py-2 border transition-all ${
                scrolled || !isHomepage
                  ? "border-foreground text-foreground hover:bg-foreground hover:text-background"
                  : "border-white text-white hover:bg-white hover:text-foreground"
              }`}
            >
              Subscribe
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className={`md:hidden flex flex-col gap-1.5 p-2 ${
              scrolled || !isHomepage ? "text-foreground" : "text-white"
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-px bg-current transition-all ${mobileOpen ? "rotate-45 translate-y-[5px]" : ""}`} />
            <span className={`block w-5 h-px bg-current transition-all ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-px bg-current transition-all ${mobileOpen ? "-rotate-45 -translate-y-[5px]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background border-t border-border">
          {[
            { label: "Divisions", href: "/#divisions" },
            { label: "Latest Episodes", href: "/#episodes" },
            { label: "About", href: "/#about" },
            { label: "Subscribe", href: "/#subscribe" },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={() => setMobileOpen(false)}
              className="block font-body text-xs tracking-widest uppercase text-foreground hover:text-ink px-6 py-4 border-b border-border transition-colors"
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
