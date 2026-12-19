# Codroom — bilingual technology magazine

**Version 0.1.0 · staging-ready source package, not a deployed production service.**

Codroom is a Next.js App Router frontend with a WordPress editorial backend, localized Persian (`/fa`) and English (`/en`), and WooCommerce as the commerce system. Public content comes from actual published WordPress entries only. This package never changes codroom.com and contains no credentials, invented prices, audio recordings, member counts, fake reviews or claimed qualifications.

## 1. Run the frontend locally

Requirements: Node.js 22+ (tested with Node 24), npm, terminal. In the extracted `codroom` folder:

```bash
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open `http://127.0.0.1:3000/fa` or `/en`. With no WordPress server, articles/podcasts/products are correctly empty. Online calculators still work. Local Inter and Vazirmatn fonts are bundled via Fontsource. The optimized WebP editorial illustrations came from the owner's previously generated Library assets.

### Private design review with the real draft files (not WordPress)

In terminal A:

```bash
npm run prepare-drafts
npm run preview-cms
```

In terminal B, on the same personal computer:

```bash
WP_URL=http://127.0.0.1:3031 ALLOW_LOCAL_DRAFT_PREVIEW=1 INDEXABLE=0 npm run dev -- --hostname 127.0.0.1
```

The local read-only adapter displays the actual 31 bilingual drafts with a visible draft banner, not invented published posts. It does not expose a public server or authenticate users. Never deploy this adapter or enable `ALLOW_LOCAL_DRAFT_PREVIEW` on a public server. Switch it off before connecting actual WordPress. Drafts have no public publication date; source and English/Persian counterparts live in `content/`.

## 2. WordPress staging setup

1. Take a verified full backup of the existing site, database, uploads and domain records. Do not overwrite the current site.
2. Provision a private, login-protected WordPress staging instance on a host supporting PHP and MySQL/MariaDB. Install WordPress, WooCommerce and the required administrator 2FA/security controls. WP-CLI is recommended.
3. Copy `wordpress/codroom-core` to `wp-content/plugins/codroom-core`, then activate it **on staging**. See its README for all fields/endpoints. PHP files need to be linted/tested in the real environment; none was available here.
4. From the WordPress directory, review the taxonomy and run the explicit seed command:

```bash
wp codroom seed-categories --yes
```

5. Copy `scripts/import-drafts.php` and `content/wordpress-drafts.json` to a non-web-served location accessible to WP-CLI. After backing up staging, use:

```bash
wp eval-file /absolute/path/import-drafts.php /absolute/path/wordpress-drafts.json
```

This produces up to 62 **draft posts** with localized taxonomy, slug, counterpart, meta description and article HTML. Existing slugs are skipped; no public publication. Draft date is not a claim about actual publication. Inspect import warnings and check all translations; if WP changes a duplicate slug, resolve counterpart manually. The article files are short-form educational starters; verify every claim/source, practical command, translation, and layout before release. Approve only genuine current news with verified source dates; none was invented.

6. Settings → Codroom: enter verified localized editorial content and page labels, actual biography/optional projects/certificates/social links, verified contact email, a real HTTPS newsletter subscription provider URL, approved imagery, and the actual public frontend URL. Set WooCommerce checkout disabled. Import only verified real products and old domains; the historical 14-domain inventory under `migration/` is not proof of ownership or current pricing.
7. Under Next.js hosting, set `WP_URL` to the actual WP server reachable from the Node process (for example `https://cms.codroom.com` only after that hostname is provisioned). `SITE_URL` should be the real staging URL during tests. Keep `INDEXABLE=0`, `ALLOW_LOCAL_DRAFT_PREVIEW=0`. Store secrets outside the repo. For staging use real HTTP authentication/IP allowlisting on both sites; noindex alone is not protection.
8. Check the API: `/wp-json/codroom/v1/content?lang=fa`, and `lang=en`. Run `npm run build`, then `npm start`. Next.js caches fetches for 120 seconds; clear/revalidate cache when needed. The frontend emits localized metadata; do not emit competing WP public blog schema for identical content. Use a single compatible SEO stack; WooCommerce's native schema owns product pages served by WP.

## 3. Hostinger / VPS production architecture

- `codroom.com` → Node.js-compatible Next.js server; `cms.codroom.com` → actual WordPress/PHP backend. Do not change production DNS until staging is signed off.
- Standard shared PHP hosting cannot be assumed to run the Next.js server. Use a Hostinger plan with supported Node application hosting or a VPS with Nginx/Caddy, Node 22+, and separate PHP/MySQL runtime. Configure TLS on both names; use HTTPS canonical URLs.
- Only the published REST content is read by Next.js. The WP admin and commerce sessions use native WordPress/WooCommerce HTTPS URLs. No administrator API key is exposed to client JavaScript.
- Once product data and gateway tests are approved, enable payments intentionally in WP settings and configure WooCommerce protected download handling; do not directly link unrestricted private download files. Existing user/order/account migration and Marketplace vendor roles require separate review. WordPress catalogue translations are not automatically invented.
- DNS tool remains disabled (requires a reviewed, allowlisted, rate-limited backend). MAC lookup uses user-supplied official IEEE CSV registry files locally rather than sending MAC addresses to another service. The other calculators run locally in the browser.
- The podcast CPT uses real MP3 files and transcript metadata; the native browser audio player supports play/pause, skip, variable speed and download. RSS XML is produced from actual published episodes. Validate enclosure URLs, byte lengths and platform-specific metadata with Apple/Spotify before submission.
- Newsletter uses an explicitly configured provider's real signup page; contact opens a verified configured email. There is no fake form or subscriber database. A native, validated anti-spam form backend or embedded provider integration is future work.
- Technical SEO: localized paths, canonical, hreflang where published counterpart exists, sitemap and robots, OG, articles/podcast/person schema, breadcrumbs and custom 404, section-level legacy redirects. Full legacy detail URL mapping requires the private export. Public product pages and schema are WooCommerce-owned. Google Search Console verification and analytics setup require real owner-approved accounts/settings.

## 4. Review gates and actual test results

Run `npm test` for deterministic tool calculations, `npm run build` for compilation. See `qa/smoke-report.json` for actual local Chromium results and the PNG screenshots. Run browser QA against staging with the supplied `npm run qa` script; it uses a headless packaged Chromium binary on Linux or `CHROMIUM_PATH` to an installed supported Chromium. The lab test is not a Lighthouse field test. It does not verify actual WordPress/PHP runtime, checkout, RSS acceptance, INP, network-throttled mobile performance, or Firefox/Safari. Do not publish until these are tested.

- Verify real HTTPS, certificate renewal, secrets, no public draft leakage, WP login/2FA, contributors vs admins, file permissions, no executable uploads, WAF/rate limits, safe backups and restoration, and dependency vulnerabilities.
- Run a real security assessment of both hosts and their installed extensions; the source includes explicit response hardening headers and HTML sanitization, not a penetration-test certification.
- Test real data, images, search, categories, canonical/hreflang links, RSS and actual orders/downloads. Measure LCP/CLS/INP on real mobile/desktop with Lighthouse and PageSpeed/CrUX after access is available.
- Keep noindex and checkout gates until the owner approves. No staging access was provided for actual publication or server changes.

## 5. Agent-assisted editorial workflow

The project includes original editorial drafts, a documented human review checklist and draft-only importer. Agents assisted with research/editorial development, utility implementation and WordPress integration in this build. A persistent autonomous agent system is **not configured or running**. For operational design and access controls see `AGENT-WORKFLOW.md`.
