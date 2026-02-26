import { Link } from "react-router-dom";
import { divisions } from "@/data/divisions";

const Footer = () => {
  return (
    <footer style={{ backgroundColor: "#111111", color: "#CCCCCC", paddingTop: "60px", paddingBottom: "60px" }}>
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-4">
            <h3
              className="font-display text-white mb-3"
              style={{ fontSize: "18px", fontWeight: 600, letterSpacing: "-0.01em" }}
            >
              Vision Podcast Network
            </h3>
            <p
              className="font-body mb-4"
              style={{ fontSize: "14px", lineHeight: "1.6", color: "#888888", maxWidth: "300px" }}
            >
              Industry conversations across 12 independent infrastructure divisions. A professional media platform by Vision Infrastructure Group Services.
            </p>
            <p className="text-label" style={{ color: "#555555", fontSize: "11px" }}>
              Powered by VIGS
            </p>
          </div>

          {/* Divisions I */}
          <div className="md:col-span-2">
            <h4 className="text-label text-white mb-5" style={{ color: "#666666" }}>Divisions</h4>
            <ul className="space-y-3">
              {divisions.slice(0, 6).map((d) => (
                <li key={d.id}>
                  <Link
                    to={`/divisions/${d.slug}`}
                    className="font-body transition-colors"
                    style={{ fontSize: "14px", color: "#CCCCCC" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#FFFFFF")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#CCCCCC")}
                  >
                    {d.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Divisions II */}
          <div className="md:col-span-2">
            <h4 className="text-label mb-5" style={{ color: "#666666" }}>&nbsp;</h4>
            <ul className="space-y-3">
              {divisions.slice(6, 12).map((d) => (
                <li key={d.id}>
                  <Link
                    to={`/divisions/${d.slug}`}
                    className="font-body transition-colors"
                    style={{ fontSize: "14px", color: "#CCCCCC" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#FFFFFF")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#CCCCCC")}
                  >
                    {d.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Listen */}
          <div className="md:col-span-2">
            <h4 className="text-label mb-5" style={{ color: "#666666" }}>Listen On</h4>
            <ul className="space-y-3">
              {["Spotify", "Apple Podcasts", "YouTube"].map((p) => (
                <li key={p}>
                  <a
                    href="#"
                    className="font-body transition-colors"
                    style={{ fontSize: "14px", color: "#CCCCCC" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#FFFFFF")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#CCCCCC")}
                  >
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div className="md:col-span-2">
            <h4 className="text-label mb-5" style={{ color: "#666666" }}>Platform</h4>
            <ul className="space-y-3">
              {[
                { label: "About the Network", href: "/#about" },
                { label: "About VIGS",         href: "#" },
                { label: "Admin Portal",        href: "/admin" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="font-body transition-colors"
                    style={{ fontSize: "14px", color: "#CCCCCC" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#FFFFFF")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#CCCCCC")}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom rule */}
        <div style={{ borderTop: "1px solid #2a2a2a", paddingTop: "24px" }} className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="font-body" style={{ fontSize: "13px", color: "#555555" }}>
            © {new Date().getFullYear()} Vision Infrastructure Group Services. All rights reserved.
          </p>
          <p className="font-body" style={{ fontSize: "13px", color: "#555555" }}>
            Vision Podcast Network — An independent media platform
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
