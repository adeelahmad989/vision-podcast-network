import { beforeEach, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";

const target = window as Window & { dataLayer?: Array<Record<string, unknown>> };

beforeEach(() => {
  vi.resetModules();
  delete target.dataLayer;
  document.querySelectorAll('script[src*="googletagmanager.com/gtm.js"]').forEach(script => script.remove());
});

it.each(["index.html", "public/404.html"])("loads GTM-W426W9QJ once in %s even if the bootstrap is executed twice", (file) => {
  const html = readFileSync(file, "utf8");
  const snippet = html.match(/<!-- Google Tag Manager -->\s*<script>([\s\S]*?)<\/script>/)?.[1];
  if (!snippet) throw new Error("Missing GTM bootstrap");
  const firstScript = document.createElement("script");
  document.head.appendChild(firstScript);
  const bootstrap = new Function("window", "document", snippet);
  bootstrap(window, document);
  bootstrap(window, document);
  expect(document.querySelectorAll('script[src="https://www.googletagmanager.com/gtm.js?id=GTM-W426W9QJ"]')).toHaveLength(1);
  expect(target.dataLayer?.filter(event => event.event === "gtm.js")).toHaveLength(1);
  firstScript.remove();
});

it("preserves queued studio events when loading the container", () => {
  target.dataLayer = [{ event: "booking_calendar_open", package: "Good" }];
  const snippet = readFileSync("index.html", "utf8").match(/<!-- Google Tag Manager -->\s*<script>([\s\S]*?)<\/script>/)?.[1];
  if (!snippet) throw new Error("Missing GTM bootstrap");
  const firstScript = document.createElement("script");
  document.head.appendChild(firstScript);
  new Function("window", "document", snippet)(window, document);
  expect(target.dataLayer?.[0]).toEqual({ event: "booking_calendar_open", package: "Good" });
  expect(target.dataLayer?.filter(event => event.event === "gtm.js")).toHaveLength(1);
  firstScript.remove();
});