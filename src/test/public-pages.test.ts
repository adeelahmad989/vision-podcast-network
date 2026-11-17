// @vitest-environment node
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { networkSchema, publicPage, publicPaths, SITE_URL } from "../lib/public-pages";

const required = ["/", "/divisions/architecture", "/divisions/surveying", "/divisions/concreting", "/divisions/electrical", "/divisions/roofing", "/divisions/traffic-control", "/divisions/residential-development", "/divisions/commercial-development", "/divisions/strata-remedial", "/divisions/advisory-legal", "/divisions/civils", "/divisions/plumbing", "/privacy-policy", "/studio-hire", "/book"];

describe("public indexing rules", () => {
  it("allows exactly the 16 requested public routes", () => {
    expect([...publicPaths]).toEqual(required);
  });
  it.each(["/admin", "/admin/login", "/divisions/civils-plumbing", "/sop/episodes"])("excludes %s", (route) => {
    expect(publicPage(route)).toBeUndefined();
  });
  it("has unique titles and descriptions for all 16 routes", () => {
    expect(new Set(publicPaths.map((p) => publicPage(p)?.title)).size).toBe(16);
    expect(new Set(publicPaths.map((p) => publicPage(p)?.description)).size).toBe(16);
  });
  it("contains only the requested schema fields and exact organization relationship", () => {
    expect(networkSchema).toEqual([
      { "@context": "https://schema.org", "@type": "WebSite", name: "Vision Podcast Network", url: "https://wollongongpodcaststudio.com.au" },
      { "@context": "https://schema.org", "@type": "Organization", name: "Vision Podcast Network", url: "https://wollongongpodcaststudio.com.au", parentOrganization: { "@type": "Organization", url: "https://www.vigs.com.au" } },
    ]);
  });
  it("lists exactly the public apex URLs, each with a recorded content revision date", () => {
    const xml = readFileSync("public/sitemap.xml", "utf8");
    expect([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])).toEqual(required.map((p) => `${SITE_URL}${p}`));
    expect([...xml.matchAll(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g)]).toHaveLength(16);
  });
  it("preserves the exact IndexNow key bytes", () => {
    expect(readFileSync("public/5e5cbaf13b89c08ee28b12495ee2eaf3.txt", "utf8")).toBe("5e5cbaf13b89c08ee28b12495ee2eaf3");
  });
  it("allows crawlers and points to the exact sitemap URL", () => {
    expect(readFileSync("public/robots.txt", "utf8")).toBe("User-agent: *\nAllow: /\nSitemap: https://wollongongpodcaststudio.com.au/sitemap.xml\n");
  });
});