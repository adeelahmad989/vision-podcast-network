import { build, type Plugin, type ResolvedConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export function prerender(): Plugin {
  let config: ResolvedConfig;
  return {
    name: "public-route-prerender",
    apply: "build",
    configResolved(resolved) { config = resolved; },
    async closeBundle() {
      if (config.build.ssr) return;
      const output = path.resolve(config.root, config.build.outDir);
      const serverOutput = path.resolve(config.root, "dist-ssr");
      // Production runtime is essential: never load the development JSX/tagger runtime here.
      process.env.NODE_ENV = "production";
      await build({
        configFile: false, root: config.root, mode: "production",
        plugins: [react()],
        resolve: { alias: { "@": path.resolve(config.root, "src") } },
        build: { ssr: "src/entry-server.tsx", outDir: serverOutput, emptyOutDir: true },
      });
      try {
        const { render, prepare, publicPaths } = await import(pathToFileURL(path.join(serverOutput, "entry-server.js")).href);
        const snapshot = await prepare();
        const template = await readFile(path.join(output, "index.html"), "utf8");
        // Route metadata replaces the shared fallback, rather than accumulating duplicate tags.
        const shell = template.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "")
          .replace(/<meta\b(?=[^>]*(?:name=["'](?:description|robots|twitter:[^"']*)["']|property=["']og:[^"']*["']))[^>]*>/gi, "")
          .replace(/<link\b(?=[^>]*rel=["']canonical["'])[^>]*>/gi, "")
          .replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, "");
        for (const route of publicPaths) {
          const { body, head } = render(route, snapshot);
          const html = shell.replace("</head>", `${head}</head>`)
            .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
            .replace(/\sdata-lov-id(?:=(?:"[^"]*"|'[^']*'|[^\s>]+))?/g, "");
          if (!html.includes("<h1") || html.includes("data-lov-id")) throw new Error(`Invalid prerender: ${route}`);
          const directory = route === "/" ? output : path.join(output, route.slice(1));
          await mkdir(directory, { recursive: true });
          await writeFile(path.join(directory, "index.html"), html);
        }
        // Private SPA entry shells contain no rendered private content and are not public prerenders.
        for (const route of ["admin", "admin/login", "sop/episodes"]) {
          const directory = path.join(output, route);
          await mkdir(directory, { recursive: true });
          await writeFile(path.join(directory, "index.html"), shell.replace("</head>",
            '<title>Internal | Vision Podcast Network</title><meta data-rh="true" name="robots" content="noindex, nofollow" /></head>'));
        }
        console.log(`Pre-rendered ${publicPaths.length} public routes with production React.`);
      } finally {
        await rm(serverOutput, { recursive: true, force: true });
      }
    },
  };
}