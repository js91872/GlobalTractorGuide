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

Photography is separately licensed and credited. Seven manufacturer marks are displayed as identification. John Deere and KIOTI use text labels. The draft legal texts and repository issue workflow should be confirmed for public operations.

No live host, DNS or proxy settings were changed.

## Publishing audit · 9 December 2026

| Check | Release candidate result |
| --- | --- |
| Build, strict TypeScript and ESLint | Passed. Production builds succeeded with indexing explicitly enabled and disabled. |
| Automated tests | 8 unit and 20 Chromium tests passed. Coverage includes the tools, invalid inputs, model filters, recall lookup, source display, responsive layouts and accessibility spot checks. |
| Internal crawl | Both modes returned HTTP 200 across 68 canonical HTML pages and 12 filtered URLs. Canonicals and robots directives matched expectations, canonical page titles and descriptions were unique, and an unknown route returned 404. |
| Search launch | The enabled build published 61 unique canonical URLs and allowed crawling. Filtered model searches were noindex, follow. The disabled build advertised no sitemap, returned zero sitemap entries and blocked crawling. |
| Host and contact | The app returned a permanent 308 from www to the apex and kept the nested path and query. Contact showed the email address and had no form. This checks the app. The public proxy and mailbox delivery require live confirmation. |

The crawl covered the complete linked launch inventory. Editorial changes focused on the six Kubota profiles from the previous audit and eight additional models from KIOTI, Mahindra, Solis and TYM. Each of those eight now addresses concrete purchase, attachment or documentation decisions using the existing market-specific evidence. The catalogue's four exact-model image credits are listed centrally. Unverified fitment, service intervals, parts and photographs are omitted. Five of the six priority Kubota profiles still need an exact-model photograph with documented reuse rights.

The release contains useful editorial material alongside structured data and tools. The absence of a special-purpose landing page in the sitemap does not by itself establish editorial quality. Future revisions should keep comparisons tied to actual purchase decisions and expand verified manual and serial-specific service coverage. Keep ads off empty search results, errors and other screens without substantive publisher content. No ad integration or AdSense application was tested. See [Google's inventory value policy](https://support.google.com/publisherpolicies/answer/11112688).

The candidate passed local publishing checks. Deployment and search launch remain separate steps. On any approved deployment, verify the live www redirect, apex HTTP response and intended live robots and sitemap behavior before treating this as the production audit.
