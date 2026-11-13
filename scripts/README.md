# Build-time public rendering

The Vite build plugin generates the 14 public HTML documents using the production JSX runtime and `react-router-dom/server.js`. It reads only anonymously readable episodes and feed configuration once per build, then renders the existing React pages. Public data retrieval errors fail the build rather than silently producing incomplete pages.

Private paths get empty SPA entry shells with `noindex, nofollow`; they are not pre-rendered public pages and never enter the sitemap. Browser fetching, authentication, newsletter subscriptions and Clarity remain unchanged. Route metadata is managed through Helmet, including after client-side navigation.

`public/404.html` exists as a standalone noindex document. Lovable's SPA fallback still controls unknown URL responses: adding this file does not establish a server-side HTTP 404 status or force hosting to select it. Verify that behavior on the published host after review; no unsupported redirect configuration is added.

Sitemap dates were verified against page content history: the privacy policy revision, division-page shared content changes and individual division URL changes. The homepage date records this request's significant change from a broken featured destination to the two real podcast pages, not a generated build timestamp. Future builds must not refresh these dates automatically.

Run `bunx vitest run src/test/public-pages.test.ts src/test/prerender.test.ts` to validate the exact allowlist, metadata, schema, IndexNow bytes, static/private output and absence of `data-lov-id` from production HTML and JavaScript. The integration test builds into an isolated project dependency directory and removes it afterward.