# QA report — Codroom 0.1.0 staging source

Test date: 2026-12-19. Actual automated tests executed locally with Node 24, Next.js 16.5.3, bundled headless Chromium. Two frontend test modes: no CMS connection, and local read-only draft adapter. Neither is a real production WordPress installation.

## Results

- `next build`: passed.
- `npm test`: 9 deterministic test cases passed (IPv4/CIDR edge cases, large integer conversion, password character groups, JSON, Unicode Base64, timestamps, storage/bandwidth/RAID, IEEE CSV longest-prefix matching and catalog metadata). DNS intentionally unavailable.
- Draft generation: 62 localized records for 31 topics; checked taxonomy, status, null publication dates, title, description, body and source references.
- HTTP/browser smoke: 42 distinct internal links in CMS-disconnected mode; 116 internal links in local draft preview. No HTTP 400+ responses for those discovered internal links. Not an exhaustive external/source-link audit.
- Actual 404 HTTP status, no horizontal overflow on the four tested home layouts, server HTML `lang` and `dir` matched FA and EN. Browser exercised dark-mode toggle, language switch on tool route, and IPv4 calculation. Preview article opened with its headings and translation URL.
- HTTP `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` present. `robots.txt` blocks all indexing in staging configuration. These checks are not a full security audit.
- `npm audit --omit=dev --json`: 0 advisories reported by the registry at test time. This does not certify vulnerability-free software or cover WordPress/PHP/plugins/hosts. See `qa/npm-audit.json`.

### Local lab observations (not field Core Web Vitals)

| Mode | Viewport / language | LCP (ms) | CLS |
|---|---|---:|---:|
| No CMS | 1440 × 900 / FA | 356 | 0.00113 |
| No CMS | 1440 × 900 / EN | 136 | 0 |
| No CMS | 390 × 844 / FA | 160 | 0.00257 |
| No CMS | 390 × 844 / EN | 88 | 0 |
| Local draft preview | 1440 × 900 / FA | 436 | 0.00102 |
| Local draft preview | 1440 × 900 / EN | 144 | 0 |
| Local draft preview | 390 × 844 / FA | 152 | 0 |
| Local draft preview | 390 × 844 / EN | 100 | 0 |

These are single local unthrottled Chromium observations from PerformanceObserver (cold/warm cache effects possible); no Lighthouse grade or production performance is claimed. INP is not measured. On real staging collect repeated throttled mobile/desktop lab results and eventual p75 field LCP/INP/CLS. Test tablet and Firefox/Safari manually. The local headless system Chromium wrapper was initially unusable; the packaged Chromium binary enabled the completed tests.

## Not verified (deployment blockers)

- PHP CLI was unavailable, so no PHP lint or runtime activation of the custom WordPress plugin or draft importer. WordPress/WooCommerce API behaviour has not been exercised on an actual WordPress installation. Local draft adapter is clearly labeled, not actual CMS.
- No real podcast audio exists. RSS acceptance and actual audio streaming/download across browsers await the owner's approved real MP3s. No false audio generated.
- No real payment gateway/product migration. Checkout is disabled by default; confirm all actual checkout routes and permissions, digital-file delivery and account/order history in staging.
- No real account integration for newsletter, analytics, Search Console, 2FA, DNS, production TLS, WAF or backups. Configure and test on real hosting. No live codroom.com deployment or DNS changes made.
- No external link exhaustive review or source claim full fact-check. No proprietary legacy site export received. Archive existing observed domain names/prices only as unverified, not public inventory.
- The 31 bilingual short-form educational drafts require review before publication, including every claim and environment-specific example. The WP CLI command has not been run against the real CMS. No persistent agent worker is active.
