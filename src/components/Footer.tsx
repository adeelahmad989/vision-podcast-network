import { Link } from "react-router-dom";
import { Radio, Twitter, Linkedin, Youtube, Mail } from "lucide-react";
import { divisions } from "@/data/divisions";

const CIVILS_PLUMBING_SLUGS = ["civils", "plumbing"];
const footerDivisions = [
  { id: "civils-plumbing", shortName: "Civils & Plumbing", websiteUrl: "https://www.vigs.com.au/divisions" },
  ...divisions.filter((d) => !CIVILS_PLUMBING_SLUGS.includes(d.slug)),
];

const Footer = () => {
  return (
    <footer className="relative bg-[hsl(180_18%_4%)] border-t border-border/50 pb-8 overflow-hidden">
      {/* Gold top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "linear-gradient(90deg, transparent 0%, hsl(174 72% 40% / 0.5) 30%, hsl(152 60% 45% / 0.5) 70%, transparent 100%)" }} />
      <div className="absolute inset-0 mesh-bg pointer-events-none opacity-40" />

      <div className="relative container mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 mb-14">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 gradient-blue rounded-lg flex items-center justify-center shadow-[0_0_16px_hsl(217_91%_60%_/_0.3)]">
                <Radio className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-sm tracking-tight text-foreground leading-none">
                  Vision Podcast
                </div>
                <div className="font-body text-[10px] tracking-[0.18em] text-blue uppercase leading-none mt-0.5 opacity-80">
                  Network
                </div>
              </div>
            </div>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4 max-w-xs">
              The authoritative podcast network for infrastructure professionals across Australia.
            </p>
        <p className="font-body text-xs text-blue/80 tracking-widest uppercase font-medium">
              Powered by VIGS
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3 mt-5">
              {[
                { Icon: Twitter, href: "#", label: "Twitter" },
                { Icon: Linkedin, href: "#", label: "LinkedIn" },
                { Icon: Youtube, href: "#", label: "YouTube" },
                { Icon: Mail, href: "#subscribe", label: "Newsletter" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg border border-border/60 flex items-center justify-center text-muted-foreground hover:text-blue hover:border-blue/40 hover:bg-blue/5 transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Divisions col 1 */}
          <div>
            <h4 className="font-display font-semibold text-xs tracking-widest uppercase text-foreground/60 mb-5">Divisions</h4>
            <ul className="space-y-3">
              {footerDivisions.slice(0, 6).map((d) => (
                <li key={d.id}>
                  <a
                    href={d.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-border group-hover:bg-blue transition-colors" />
                    {d.shortName}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Divisions col 2 */}
          <div>
            <h4 className="font-display font-semibold text-xs tracking-widest uppercase text-foreground/60 mb-5">&nbsp;</h4>
            <ul className="space-y-3">
              {footerDivisions.slice(6, 11).map((d) => (
                <li key={d.id}>
                  <a
                    href={d.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-border group-hover:bg-blue transition-colors" />
                    {d.shortName}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display font-semibold text-xs tracking-widest uppercase text-foreground/60 mb-5">Resources</h4>
            <ul className="space-y-3">
              {[
                { label: "Spotify", href: "#" },
                { label: "Apple Podcasts", href: "#" },
                { label: "YouTube", href: "#" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-border group-hover:bg-blue transition-colors" />
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/admin"
                  className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1 h-1 rounded-full bg-border group-hover:bg-blue transition-colors" />
                  Admin Portal
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1 h-1 rounded-full bg-border group-hover:bg-blue transition-colors" />
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="divider-blue mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-muted-foreground/50">
            © 2026 Vigs IP Pty Ltd. All rights reserved.
          </p>
          <p className="font-body text-xs text-muted-foreground/50 tracking-wider">
            Vision Podcast Network — A Vision Infrastructure Brand
          </p>
          <p className="font-body text-xs text-muted-foreground/50">
            Marketed by{" "}
            <a href="https://www.digitalgracemarketing.com.au" target="_blank" rel="noopener noreferrer" className="text-teal hover:text-emerald transition-colors underline underline-offset-2">
              www.digitalgracemarketing.com.au
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
