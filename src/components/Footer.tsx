import { Link } from "react-router-dom";
import { Mic2 } from "lucide-react";
import { divisions } from "@/data/divisions";

const Footer = () => {
  return (
    <footer className="bg-navy-deep border-t border-border pb-24">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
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
            </div>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mt-4">
              Industry conversations across our Infrastructure Divisions.
            </p>
            <p className="font-body text-xs text-gold mt-3 tracking-widest uppercase">
              Powered by VIGS
            </p>
          </div>

          {/* Divisions col 1 */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-4">Divisions</h4>
            <ul className="space-y-2">
              {divisions.slice(0, 6).map((d) => (
                <li key={d.id}>
                  <a
                    href={d.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-foreground/70 hover:text-gold transition-colors"
                  >
                    {d.shortName}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Divisions col 2 */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-4">&nbsp;</h4>
            <ul className="space-y-2">
              {divisions.slice(6, 12).map((d) => (
                <li key={d.id}>
                  <a
                    href={d.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-foreground/70 hover:text-gold transition-colors"
                  >
                    {d.shortName}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Network */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-4">Network</h4>
            <ul className="space-y-2">
              {["Spotify", "Apple Podcasts", "YouTube"].map((p) => (
                <li key={p}>
                  <a href="#" className="font-body text-sm text-foreground/70 hover:text-gold transition-colors">
                    {p}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/admin" className="font-body text-sm text-foreground/70 hover:text-gold transition-colors">
                  Admin Portal
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="font-body text-sm text-foreground/70 hover:text-gold transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider-gold my-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-muted-foreground">
            © 2026 Vision Infrastructure Group Services. All rights reserved.
          </p>
          <p className="font-body text-xs text-muted-foreground">
            Vision Podcast Network — A VIGS Platform
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
