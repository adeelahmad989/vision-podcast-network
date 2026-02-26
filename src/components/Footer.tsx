import { Link } from "react-router-dom";
import { divisions } from "@/data/divisions";

const Footer = () => {
  return (
    <footer className="bg-charcoal text-white">
      {/* Top rule */}
      <div className="h-[2px] bg-ink w-full" />

      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-14">
          {/* Brand */}
          <div className="md:col-span-4">
            <p className="font-body text-[9px] tracking-[0.25em] uppercase text-ink-light mb-3">
              Powered by Vision Infrastructure Group Services
            </p>
            <h2 className="font-display font-bold text-xl tracking-tight text-white mb-4 leading-snug">
              Vision Podcast Network
            </h2>
            <p className="font-body text-sm text-white/50 leading-relaxed max-w-xs">
              Industry conversations across 12 independent infrastructure divisions. A professional media platform for the built environment.
            </p>
          </div>

          {/* Divisions I */}
          <div className="md:col-span-2">
            <h4 className="font-body text-[10px] tracking-[0.18em] uppercase text-white/40 mb-5">Divisions</h4>
            <ul className="space-y-3">
              {divisions.slice(0, 6).map((d) => (
                <li key={d.id}>
                  <Link
                    to={`/divisions/${d.slug}`}
                    className="font-body text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {d.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Divisions II */}
          <div className="md:col-span-2">
            <h4 className="font-body text-[10px] tracking-[0.18em] uppercase text-white/40 mb-5">&nbsp;</h4>
            <ul className="space-y-3">
              {divisions.slice(6, 12).map((d) => (
                <li key={d.id}>
                  <Link
                    to={`/divisions/${d.slug}`}
                    className="font-body text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {d.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Network */}
          <div className="md:col-span-2">
            <h4 className="font-body text-[10px] tracking-[0.18em] uppercase text-white/40 mb-5">Listen On</h4>
            <ul className="space-y-3">
              {["Spotify", "Apple Podcasts", "YouTube"].map((p) => (
                <li key={p}>
                  <a href="#" className="font-body text-sm text-white/60 hover:text-white transition-colors">
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div className="md:col-span-2">
            <h4 className="font-body text-[10px] tracking-[0.18em] uppercase text-white/40 mb-5">Platform</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/#about" className="font-body text-sm text-white/60 hover:text-white transition-colors">
                  About the Network
                </Link>
              </li>
              <li>
                <a href="#" className="font-body text-sm text-white/60 hover:text-white transition-colors">
                  About VIGS
                </a>
              </li>
              <li>
                <Link to="/admin" className="font-body text-sm text-white/60 hover:text-white transition-colors">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/30">
            © {new Date().getFullYear()} Vision Infrastructure Group Services. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/30">
            Vision Podcast Network — An independent media platform
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
