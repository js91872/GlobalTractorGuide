# Architecture and preview deployment

The English preview uses Next.js App Router and strict TypeScript. Model and comparison detail routes are statically generated. The model finder renders on the server. Calculators use browser-side React and pure TypeScript functions. The catalogue stores evidence alongside individual values and identifies models separately from market-specific variants. The model catalogue, comparison pages, manual index and service lookup use the same evidence records.

The preview blocks indexing and has an empty sitemap. Enable indexing and populate the sitemap from approved content only when the launch content and deployment are authorized.

Use an isolated service account, PM2 daemon, release directory and unused loopback port. The sample Nginx virtual host uses port 3176. Check availability and keep the port consistent between Nginx and the release environment. Configure TLS and DNS during authorized infrastructure work.

Run `scripts/release.sh deploy COMMIT_SHA` from the authorized repository checkout. The script builds the release in a new directory, runs checks, starts the named PM2 process and checks its loopback response. Record the release directory name from the resolved `current` symlink. Roll back using `scripts/release.sh rollback RELEASE_ID` with a previous release directory name. Rollback uses the same startup and health checks. The restart may create a brief window without an active upstream. Rehearse on a disposable VPS before production.

## Design and catalogue routes

The homepage combines a responsive Next.js image, model search, manufacturer filters, four resource cards and a five-tool panel. Model and comparison details use statically generated layouts. Search runs on the server using query parameters, including direct links from the manufacturer strip. /manuals links directly to official publications and manufacturer portals. Credits are listed at /credits. Browser screenshots are collected from a local production build through Playwright.

## Launch configuration

The default build is a restricted preview. Set `GTG_INDEXING=enabled` in the build and process environment only for the authorized public release. This enables the canonical XML content sitemap and changes robots and page metadata to allow indexing. Rebuild when changing this setting. Do not serve an indexing-enabled staging build on a public host.

Example authorized release command from the project checkout:

```sh
GTG_INDEXING=enabled GTG_ROOT=/var/www/globaltractorguide GTG_PORT=3176 scripts/release.sh deploy COMMIT_SHA
```

Nginx must use the same loopback port. Configure the intended PM2 home and service account for this app. Verify ownership, DNS, TLS and the Nginx configuration on the host before switching traffic. Record the old and new release IDs, and verify the homepage, server-side model filter, calculator assets, robots and sitemap after switching traffic. Rollback restores the previous release directory, built assets and preview/indexing mode that was compiled with that release. The script records the indexing configuration in each release and reapplies it at runtime during rollback.
