// @vitest-environment node
import { it, expect } from "vitest";
import { build } from "vite";
import { JSDOM } from "jsdom";
import { mkdtemp, readFile, rm, readdir } from "node:fs/promises";
import { prerender } from "../../scripts/prerender";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";
import { publicPaths, publicPage, SITE_URL, networkSchema } from "../lib/public-pages";
import { studioShareImage } from "../lib/studio-details";

it("produces crawler-readable production HTML for every allowed page and no private content", async () => {
  const output = await mkdtemp(path.join(process.cwd(), "node_modules/.prerender-test-"));
  try {
    await build({ configFile: false, mode: "production", plugins: [react(), prerender()],
      resolve: { alias: { "@": path.resolve("src") } }, build: { outDir: output } });
    for (const route of publicPaths) {
      const file = path.join(output, route === "/" ? "index.html" : `${route.slice(1)}/index.html`);
      const html = await readFile(file, "utf8");
      const doc = new JSDOM(html).window.document;
      const page = publicPage(route);
      expect(doc.querySelector("h1")?.textContent?.trim()).toBeTruthy();
      expect(doc.querySelector("#root")?.textContent?.split(/\s+/).length).toBeGreaterThan(50);
      if (route.startsWith("/divisions/")) {
        expect(doc.querySelector("#root")?.textContent).toContain(page?.description);
      }
      expect(doc.querySelectorAll("title")).toHaveLength(1);
      expect(doc.title).toBe(page?.title);
      expect(doc.querySelectorAll('meta[name="description"]')).toHaveLength(1);
      expect(doc.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(page?.description);
      expect(doc.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
      expect(doc.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(`${SITE_URL}${route}`);
      for (const [property, value] of Object.entries({ "og:title": page?.title, "og:description": page?.description, "og:url": `${SITE_URL}${route}`, "og:type": "website" })) {
        expect(doc.querySelectorAll(`meta[property="${property}"]`)).toHaveLength(1);
        expect(doc.querySelector(`meta[property="${property}"]`)?.getAttribute("content")).toBe(value);
      }
      expect(JSON.parse(doc.querySelector('script[type="application/ld+json"]')?.textContent || "null")).toEqual(networkSchema);
      expect(doc.querySelectorAll("[data-lov-id]")).toHaveLength(0);
      if (["/", "/studio-hire", "/book"].includes(route)) {
        expect(doc.querySelector('meta[property="og:image"]')?.getAttribute("content")).toBe(`${SITE_URL}${studioShareImage.url}`);
        expect(doc.querySelector('meta[name="twitter:image"]')?.getAttribute("content")).toBe(`${SITE_URL}${studioShareImage.url}`);
      }
      expect(html).not.toContain("Lovable Generated Project");
      expect(html).toContain('"ybb394z2wj"');
      if (route === "/") {
        expect(doc.querySelector('a[href="/divisions/civils"]')).not.toBeNull();
        expect(doc.querySelector('a[href="/divisions/plumbing"]')).not.toBeNull();
        expect(doc.querySelector('a[href="/divisions/civils-plumbing"]')).toBeNull();
        expect(doc.querySelector('a[href="https://celaw.com.au/"]')).not.toBeNull();
      }
      expect(doc.querySelector("nav a[href='/admin']")).toBeNull();
      expect(doc.querySelector("footer a[href='/admin']")).toBeNull();
    }
    expect((await readdir(path.join(output, "divisions")))).toHaveLength(12);
    for (const route of ["admin", "admin/login", "sop/episodes"]) {
      const doc = new JSDOM(await readFile(path.join(output, route, "index.html"), "utf8")).window.document;
      expect(doc.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex, nofollow");
      expect(doc.querySelector("#root")?.textContent).toBe("");
      expect(doc.querySelector('link[rel="canonical"]')).toBeNull();
      expect(doc.querySelector('script[type="application/ld+json"]')).toBeNull();
    }
    const notFound = new JSDOM(await readFile(path.join(output, "404.html"), "utf8")).window.document;
    expect(notFound.title).toBe("Page not found | Vision Podcast Network");
    expect(notFound.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex");
    expect(notFound.querySelector('link[rel="canonical"]')).toBeNull();
    const bundle = (await readdir(path.join(output, "assets"))).find((file) => file.endsWith(".js"));
    if (!bundle) throw new Error("Missing production JavaScript bundle");
    expect(await readFile(path.join(output, "assets", bundle), "utf8")).not.toContain("data-lov-id");
  } finally {
    if (process.env.KEEP_PRERENDER_TEST_OUTPUT) {
      await import("node:fs/promises").then(({ writeFile }) => writeFile("/tmp/prerender-output-path", output));
    } else await rm(output, { recursive: true, force: true });
  }
}, 120000);