# Architecture and preview deployment

The English preview uses Next.js App Router and strict TypeScript. Content routes are statically generated. Calculators use browser-side React and pure TypeScript functions. The catalogue stores evidence alongside individual values and identifies models separately from market-specific variants. Catalogue research is currently consumed only by the service lookup.

The preview blocks indexing and has an empty sitemap. Enable indexing and populate the sitemap from approved content only when the launch content and deployment are authorized.

Use an isolated service account, PM2 daemon, release directory and unused loopback port. The sample Nginx virtual host uses port 3176. Check availability and keep the port consistent between Nginx and the release environment. Configure TLS and DNS during authorized infrastructure work.

Run `scripts/release.sh deploy COMMIT_SHA` from the authorized repository checkout. The script builds the release in a new directory, runs checks, starts the named PM2 process and checks its loopback response. Record the release directory name from the resolved `current` symlink. Roll back using `scripts/release.sh rollback RELEASE_ID` with a previous release directory name. Rollback uses the same startup and health checks. The restart may create a brief window without an active upstream. Rehearse on a disposable VPS before production.

## Design and catalogue routes

The homepage combines a responsive Next.js image, model search, manufacturer filters, four resource cards and a five-tool panel. Model and comparison details use statically generated layouts. Search runs on the server using query parameters, including direct links from the manufacturer strip. /manuals links directly to official publications and manufacturer portals. Credits are listed at /credits. Browser screenshots are collected from a local production build through Playwright.
