# Release candidate quality audit

## Test results

- Production Next.js build, strict TypeScript and ESLint passed.
- Six Node tests passed, covering tool calculations, catalogue identity, supported markets, evidence references and comparison pairs.
- Eleven Chromium tests passed. Coverage includes all five tools, invalid loan input, search and market filters, 74 internal and filtered URLs, canonical URLs, 404 handling and breadcrumb JSON-LD.
- Chromium screenshot and layout coverage includes desktop, tablet and mobile. Axe checks passed on the homepage, horsepower calculator and a model profile at desktop and mobile sizes. This is automated spot coverage.
- The index-enabled build ran on loopback. Robots advertised the sitemap, all 58 sitemap entries were distinct canonical production URLs, and index metadata was verified on both a static model and the dynamic UK filter.
- The release shell script passed syntax validation. The previous revision built from the Git release archive. The staging PM2 daemon could not connect to its Unix socket in this execution environment, so Nginx, PM2 startup and rollback require a target-host rehearsal.

## SEO and evidence

The default configuration blocks indexing and omits sitemap entries. Public indexing is gated by explicit configuration. Canonical model, comparison, guide and tool routes are included in the public sitemap. Filtered URL variants canonicalize to the model index.

Source records preserve the market, configuration, publication and reference location. Direct-access tests returned 403 for several KIOTI and CNH publications and 503 for the Nebraska archive from this environment, although source pages and indexed document excerpts provided evidence. Citation coverage is uneven for manuals, fluids, parts, service intervals, exact production years and serial ranges. The public site still needs an independent technical review of the selected claims.

Photography is separately licensed and credited. Six manufacturer marks are displayed as identification. John Deere, KIOTI and Solis use text labels. The draft legal texts and repository issue workflow should be confirmed for public operations.

No live host, DNS or proxy settings were changed.
