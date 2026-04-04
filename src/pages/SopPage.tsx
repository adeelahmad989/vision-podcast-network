import { Link } from "react-router-dom";
import { ArrowLeft, Radio, Rss, Settings, RefreshCw, CheckCircle, AlertCircle, ExternalLink } from "lucide-react";

const steps = [
  {
    title: "1. Log in to the Admin Panel",
    icon: <Settings className="w-5 h-5 text-teal" />,
    content: [
      "Navigate to the admin login page at `/admin/login`.",
      "Enter your admin email and password credentials.",
      "Once authenticated, you'll be redirected to the Admin Dashboard.",
    ],
  },
  {
    title: "2. Locate the Division Feed Configuration",
    icon: <Rss className="w-5 h-5 text-emerald-400" />,
    content: [
      "On the Admin Dashboard, you'll see all 11 division cards listed.",
      "Click on the division you want to add episodes to — this expands its feed configuration panel.",
      "Each division has four URL fields: RSS Feed URL, Spotify URL, Apple Podcasts URL, and YouTube URL.",
    ],
  },
  {
    title: "3. Add or Update the RSS Feed URL",
    icon: <Rss className="w-5 h-5 text-teal" />,
    content: [
      "Paste the podcast's RSS feed URL into the 'RSS Feed URL' field. This is the primary source for episode data.",
      "The RSS feed should be a standard podcast RSS/XML feed (e.g., from Anchor, Buzzsprout, Podbean, Spotify for Podcasters, etc.).",
      "Optionally fill in the Spotify, Apple Podcasts, and YouTube URLs for the 'Listen On' section.",
      "Click the 'Save Configuration' button to persist your changes.",
    ],
  },
  {
    title: "4. Sync Episodes from the RSS Feed",
    icon: <RefreshCw className="w-5 h-5 text-emerald-400" />,
    content: [
      "After saving the RSS URL, click the 'Sync Feed' button on that division's card.",
      "The system will fetch the RSS feed, parse the latest episodes (up to 10), and upsert them into the database.",
      "A success or error message will appear confirming the sync result.",
      "Episodes are automatically de-duplicated by their unique GUID — re-syncing won't create duplicates.",
    ],
  },
  {
    title: "5. Automatic Daily Sync",
    icon: <CheckCircle className="w-5 h-5 text-teal" />,
    content: [
      "A daily cron job runs at 3:00 AM UTC and automatically syncs all divisions that have an RSS URL configured.",
      "This ensures new episodes appear on the site without manual intervention.",
      "You can always trigger a manual sync from the Admin Dashboard if you need episodes to appear immediately.",
    ],
  },
  {
    title: "6. Verify Episodes on the Site",
    icon: <Radio className="w-5 h-5 text-emerald-400" />,
    content: [
      "Go to the homepage and scroll to the 'Latest Episodes' section to see episodes across all divisions.",
      "Navigate to a specific division page (e.g., `/divisions/electrical`) to see episodes filtered for that division.",
      "Episodes display the title, excerpt, duration, publish date, thumbnail, and an audio player.",
    ],
  },
];

const troubleshooting = [
  {
    q: "No episodes appear after syncing",
    a: "Ensure the RSS URL is correct and publicly accessible. Check that the feed contains valid <item> entries with enclosure tags for audio.",
  },
  {
    q: "Episodes are missing thumbnails",
    a: "Thumbnails are pulled from <itunes:image>, <media:thumbnail>, or <image> tags in the RSS feed. If the feed doesn't include these, no thumbnail will display.",
  },
  {
    q: "Sync shows an error",
    a: "Common causes: the RSS URL returns a 403/404, the feed is behind authentication, or the XML is malformed. Try opening the RSS URL directly in a browser to verify.",
  },
  {
    q: "Duplicate divisions showing",
    a: "Civils and Plumbing are merged into one 'Civils & Plumbing' entry across the site. Both slugs ('civils' and 'plumbing') are valid in the database — episodes from either will appear under the combined filter.",
  },
];

const SopPage = () => (
  <div className="min-h-screen bg-background">
    <div className="container mx-auto px-6 py-16 max-w-3xl">
      {/* Back link */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to site
      </Link>

      {/* Header */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal/10 border border-teal/20 mb-4">
          <AlertCircle className="w-3.5 h-3.5 text-teal" />
          <span className="font-body text-xs font-semibold tracking-wider uppercase text-teal">Internal SOP</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          How to Add Podcast Episodes
        </h1>
        <p className="font-body text-muted-foreground leading-relaxed">
          Standard Operating Procedure for adding and managing podcast episodes on the Vision Podcast Network website.
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-8 mb-16">
        {steps.map((step, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border/60 bg-surface/40 p-6 hover:border-teal/30 transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              {step.icon}
              <h2 className="font-display text-lg font-bold text-foreground">{step.title}</h2>
            </div>
            <ul className="space-y-2.5 pl-1">
              {step.content.map((line, j) => (
                <li key={j} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal/60 shrink-0" />
                  <span className="font-body text-sm text-muted-foreground leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Quick reference */}
      <div className="rounded-2xl border border-border/60 bg-surface/40 p-6 mb-12">
        <h2 className="font-display text-lg font-bold text-foreground mb-4">Quick Reference Links</h2>
        <div className="space-y-2">
          {[
            { label: "Admin Dashboard", href: "/admin" },
            { label: "Admin Login", href: "/admin/login" },
            { label: "Homepage (verify episodes)", href: "/" },
          ].map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="flex items-center gap-2 font-body text-sm text-teal hover:text-emerald-400 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              {link.label}
              <span className="text-muted-foreground/40 ml-1">{link.href}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Troubleshooting */}
      <div className="mb-16">
        <h2 className="font-display text-xl font-bold text-foreground mb-6">Troubleshooting</h2>
        <div className="space-y-4">
          {troubleshooting.map((item, i) => (
            <div key={i} className="rounded-xl border border-border/40 bg-background/60 p-5">
              <p className="font-body text-sm font-semibold text-foreground mb-2">{item.q}</p>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="font-body text-xs text-muted-foreground/40 text-center">
        Vision Podcast Network — Internal Documentation
      </p>
    </div>
  </div>
);

export default SopPage;
