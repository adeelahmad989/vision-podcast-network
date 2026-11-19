# Rendering rules
- Maintain the explicit public route allowlist (count asserted in tests) in the shared metadata module; private and virtual slugs must never enter pre-render output or the sitemap.
- Pre-render the same AppContent through StaticRouter and HelmetProvider in a production-only server bundle during Vite builds; this keeps crawler content aligned with the actual pages without changing hosted routing.
- Manage route metadata centrally outside page components; private screens remain untouched and carry noindex while public canonicals remain self-referencing.
- Sitemap lastmod values must come from verified page-specific content revisions, never the current date or build time; update them only for significant content changes.
- Populate pre-rendering from one anonymous public episode/feed snapshot through a server-only provider; never read auth or newsletter data, and leave browser fetching unchanged.
- Keep shared studio public facts in a public-only module consumed by the studio pages and central metadata; never put private address data in client or pre-render inputs, to prevent public disclosure.
- Keep confirmed booking prices and terms in a public-only booking module, covered by value-based tests; embed the existing GHL calendar instead of duplicating its booking rules or customer storage.