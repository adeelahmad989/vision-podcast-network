import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    /* ── Exact max-width grid ── */
    container: {
      center: true,
      padding: { DEFAULT: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1320px" },
    },
    extend: {
      colors: {
        border:      "hsl(var(--border))",
        input:       "hsl(var(--input))",
        ring:        "hsl(var(--ring))",
        background:  "hsl(var(--background))",
        foreground:  "hsl(var(--foreground))",
        primary: {
          DEFAULT:    "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT:    "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT:    "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT:    "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT:    "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT:    "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT:    "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        /* Brand tokens */
        ink: {
          DEFAULT: "hsl(var(--ink))",
          light:   "hsl(var(--ink-light))",
        },
        orange:  "hsl(var(--orange))",
        surface: "hsl(var(--surface))",
        sidebar: {
          DEFAULT:            "hsl(var(--sidebar-background))",
          foreground:         "hsl(var(--sidebar-foreground))",
          primary:            "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent:             "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border:             "hsl(var(--sidebar-border))",
          ring:               "hsl(var(--sidebar-ring))",
        },
      },
      fontFamily: {
        display: ["Inter Tight", "Helvetica Neue", "Arial", "sans-serif"],
        body:    ["Inter", "Source Sans Pro", "Arial", "sans-serif"],
      },
      fontSize: {
        /* Exact typographic scale */
        hero:    ["64px",  { lineHeight: "1.05", letterSpacing: "-0.03em", fontWeight: "600" }],
        section: ["36px",  { lineHeight: "1.1",  letterSpacing: "-0.02em", fontWeight: "600" }],
        div:     ["24px",  { lineHeight: "1.2",  letterSpacing: "-0.015em", fontWeight: "600" }],
        label:   ["12px",  { lineHeight: "1.4",  letterSpacing: "0.08em"  }],
      },
      spacing: {
        section:        "80px",
        "section-sm":   "48px",
        "card-pad":     "24px",
        "col-gap":      "24px",
      },
      maxWidth: {
        "hero-text":    "700px",
        "content":      "1200px",
        "container":    "1320px",
      },
      borderRadius: {
        DEFAULT: "4px",
        lg:      "4px",
        md:      "4px",
        sm:      "2px",
      },
      boxShadow: {
        card:   "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
        "card-hover": "0 4px 12px rgba(0,0,0,0.08)",
        nav:    "0 1px 0 0 hsl(var(--border))",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up":   { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
        "fade-in":        { from: { opacity: "0" }, to: { opacity: "1" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up":   "accordion-up 0.2s ease-out",
        "fade-in":        "fade-in 0.3s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
