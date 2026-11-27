import { beforeEach, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";

const target = window as Window & { dataLayer?: Array<Record<string, unknown>> };

beforeEach(() => {
  vi.resetModules();
  delete target.dataLayer;
  document.querySelectorAll('script[src*="googletagmanager.com/gtm.js"]').forEach(script => script.remove());
});

it.each(["index.html", "public/404.html"])("loads only GTM-KRD8X7RQ once in %s and initializes once", (file) => {
  const html = readFileSync(file, "utf8");
  const loader = html.match(/<script async src="https:\/\/www.googletagmanager.com\/gtm.js\?id=GTM-KRD8X7RQ"><\/script>/g);
  expect(loader).toHaveLength(1);
  expect(html).not.toContain("GTM-W426W9QJ");
  expect(html).not.toContain("googletagmanager.com/gtag/js");
  expect(html).toContain('ns.html?id=GTM-KRD8X7RQ');
  expect(html.indexOf('<!-- Google Tag Manager -->')).toBeLessThan(html.indexOf('<meta'));
  const snippet = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  if (!snippet) throw new Error("Missing GTM bootstrap");
  const firstScript = document.createElement("script");
  firstScript.src = "https://www.googletagmanager.com/gtm.js?id=GTM-KRD8X7RQ";
  document.head.appendChild(firstScript);
  const bootstrap = new Function("window", "document", snippet);
  bootstrap(window, document);
  bootstrap(window, document);
  expect(document.querySelectorAll('script[src="https://www.googletagmanager.com/gtm.js?id=GTM-KRD8X7RQ"]')).toHaveLength(1);
  expect(target.dataLayer?.filter(event => event.event === "gtm.js")).toHaveLength(1);
  firstScript.remove();
});

it("preserves queued studio events when loading the container", () => {
  target.dataLayer = [{ event: "booking_calendar_open", package: "Good" }];
  const snippet = readFileSync("index.html", "utf8").match(/<script>([\s\S]*?)<\/script>/)?.[1];
  if (!snippet) throw new Error("Missing GTM bootstrap");
  const firstScript = document.createElement("script");
  document.head.appendChild(firstScript);
  new Function("window", "document", snippet)(window, document);
  expect(target.dataLayer?.[0]).toEqual({ event: "booking_calendar_open", package: "Good" });
  expect(target.dataLayer?.filter(event => event.event === "gtm.js")).toHaveLength(1);
  firstScript.remove();
});