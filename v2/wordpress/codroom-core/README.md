# Codroom Core — WordPress editorial backend

This is a custom, minimal WordPress plugin. The public magazine is the separate Next.js frontend; WordPress supplies actual articles, category data, podcasts, editable content and WooCommerce catalogue entries. No samples, fabricated products, audio, users or statistics are installed. **Activate on a backed-up staging installation first**. PHP 7.4+ is declared; a supported current PHP release and WordPress are recommended.

## Installation and safety

1. Back up the website database, uploads and plugin directory; obtain a staging copy of the previous website first.
2. Place the `codroom-core` directory in `wp-content/plugins/`, activate it, and enable HTTPS. The plugin does not automatically change or migrate existing entries.
3. Go to Settings → Codroom; configure the localized title, descriptions, home text, About Reyhaneh, real contact details and social links. Do not invent biography details. Set the actual public frontend URL only after staging routing is reviewed.
4. Install WooCommerce separately if commerce is needed. The plugin blocks normal WooCommerce public purchasing by default. Existing orders/users/uploads remain unchanged. Review gateway, custom checkout extensions, refunds, customer access and file download protections before enabling checkout in Settings → Codroom.
5. On staging use a protected login/network gate; use one chosen SEO system. The Next.js frontend owns its SEO output; the WP backend is not the public blog. Do not duplicate the frontend with a WordPress SEO-rendered public site.
6. Apply updates, least-privilege contributor/editor accounts, administrator 2FA, secure backup/restore, HTTPS, WAF/rate limits, and host-level file/media hardening. The plugin does not itself configure server 2FA, DNS, a payment gateway, analytics or a backup service.

## Categories and translation

WordPress manages hierarchy via Posts → Categories. For any bilingual topic, create two terms, one in each language (e.g. WordPress slugs `networking-basics-fa` and `networking-basics-en`), set both Codroom URL slug fields to `networking-basics`, set their language fields to `fa` and `en`, and place each under its corresponding same-language parent. Public URLs may therefore be `/fa/category/networking-basics` and `/en/category/networking-basics`. Edit the descriptions to suit each language. Configure existing terms deliberately instead of overwriting them.

The supplied `categories.json` describes all requested editorial categories. Optionally, after reviewing the manifest and backup, run on the staging server:

```bash
wp codroom seed-categories
# or, as part of an explicitly reviewed scripted deployment:
wp codroom seed-categories --yes
```

This command creates missing terms; conflicts are skipped with a warning and existing terms are not appropriated. It does not publish articles. Public REST category results omit terms with zero visible entries and count only published, non-password-protected, same-language entries and their classified parents. Assign each post or episode a category in its own language. Review existing taxonomy conflicts and migration redirects by inspecting real legacy content.

## Editorial workflow

- Create two separate WordPress posts in Draft; select each version's actual language in the Codroom editorial box.
- Provide the full article body, original title/excerpt, genuine references and images with alt text; set the dedicated meta description. Set the counterpart post slug after creating the translation. A link is emitted only if the translated entry is itself publicly published.
- The Featured and Recommended flags are optional editorial choices, not popularity metrics.
- Keep generated content in Draft pending human verification and Reyhaneh's explicit publication approval.
- WP-native dates are returned; dates are not invented. WordPress Media Library uploaded files are commonly public even before a post is published: store unreleased/private audio outside public uploads until cleared.
- A draft importer or agent can create entries with authenticated WordPress editing permissions; avoid publishing through automation. For a trusted local importer using WP-CLI:

```bash
# Create a DRAFT. Real article text comes from an approved editorial file.
ID=$(wp post create article-fa.html --post_type=post --post_title='عنوان بررسی‌شده' --post_status=draft --porcelain)
wp post meta update "$ID" _codroom_lang fa
wp post meta update "$ID" _codroom_translation_slug reviewed-english-slug
wp post meta update "$ID" _codroom_meta_description 'توضیحات واقعی مقاله'
# Assign an existing verified term id, never a made-up value.
# wp post term set "$ID" category REAL_TERM_ID --by=id
```

The internal meta keys are deliberately not writable via the plugin's public API. WordPress core authenticated editor functions remain available according to its user roles. An agent importer must use authenticated server-side editing (local WP CLI or a separately reviewed authentication integration), not a public write endpoint.

## Podcast

Create a new Codroom Podcasts item in Draft. Upload an actual recording (MP3) and select the attachment via the native Media Library button. The server verifies attachment type; it never fetches arbitrary audio URLs. Enter duration seconds, transcript, excerpt, title, language, category and actual cover image (featured image). Do not publish until the recording and written transcript are verified. No auto-generated recordings or episodes are installed.

Feed: `https://<wordpress-host>/?codroom_podcast_feed=fa` and likewise `en`. RSS 2.0 audio items include real MP3 URL, measured local file bytes, stable GUID, date, and optional duration/cover. The feed excludes entries missing published, valid local MP3 data; offloaded media without a local file length requires integration work. Configure real podcast title/description, cover, platform category, explicit-content rating, owner email, and frontend base URL before submission. The owner email is included publicly in RSS only if supplied, so confirm permission before adding it. Test all feed URLs, audio files, artwork format/dimensions, and required RSS metadata in the chosen directories' validators; no claim of Apple or Spotify acceptance has been made.

## API Contract (Next.js only reads public data)

Base `<WP_URL>/wp-json/codroom/v1`.

- `GET /content?lang=fa|en&page=1&limit=30&search=keyword&category=123`: site, categories, posts, podcasts, products, WooCommerce links, RSS URL, page counts. limit 1–50; page 1–1000; search 200 chars max; category optional. Counts are actual WP query results; incomplete podcasts are excluded from serialized results and may mean a shorter podcast page.
- `GET /article/{slug}?lang=fa|en`: single published article, 404 if unavailable.
- `GET /podcast/{slug}?lang=fa|en`: single published episode with valid MP3, 404 if unavailable.

Article: `id,slug,title,excerpt,content,date,modified,category_ids,image:{url,alt},lang,translation_slug,meta_description,featured,recommended,tags`.
Podcast adds `audio_url,audio_bytes,duration,transcript`.
Categories: `id,slug,name,description,parent,count`.
Site: Settings → Codroom localized fields. `section_labels`, `tool_content` and `page_content` each accept a JSON object mapping frontend keys to editable strings, e.g. `{"latest":"تازه‌ترین مطالب"}`; the frontend must implement the keys it reads.
Newsletter: `site.newsletter_url` is a real HTTPS provider-hosted signup page, configured in WP. No local email collection or fabricated successful submission. Contact: `site.contact_email` is configured explicitly; the frontend can open an email client or link to a reviewed form service. A real submission system or subscriber list requires additional provider consent, privacy policy, anti-spam and rate limiting.
Shop: real WooCommerce URLs (`url,account_url,cart_url,checkout_url,downloads_url,orders_url`) and `checkout_enabled`. Checkout URL is blank until enabled. Products are published, visible WooCommerce catalogue entries; no price is invented, null means absent. Product translation is handled by the actual WooCommerce catalogue or a verified multilingual commerce integration; no translated or duplicate product records are generated.
WP-native shop URLs handle authenticated sessions, account details, orders and paid secure downloads; never put WooCommerce administrator API keys into the Next.js browser bundle. The plugin never serializes private orders, downloads, passwords or customers.

## Verification required on real staging

- No actual WordPress/PHP runtime was present in the build environment. Install and lint with `php -l codroom-core.php` and `php -l seed-categories.php`; activate on staging and check PHP logs.
- Confirm drafts, future dates, private and password-protected articles are absent in public responses; test both translations and categories.
- Check authenticated WordPress editing and capability/nonces on settings and metadata.
- Confirm WooCommerce normal add-to-cart, variation purchasing, classic checkout and Store API checkout routes reject purchase when disabled; test installed payment and custom checkout plugins and existing download access separately.
- Test RSS XML with a publicly approved MP3 and exact length, verify valid enclosure response and feed validator.
- Verify staging cache invalidation, image/media permissions, frontend sanitization, performance, broken links, migration redirects and browser support.

### References consulted

- WordPress custom post type API: https://developer.wordpress.org/reference/functions/register_post_type/
- WordPress REST API custom content: https://developer.wordpress.org/rest-api/extending-the-rest-api/adding-rest-api-support-for-custom-content-types/
- WordPress REST routes: https://developer.wordpress.org/reference/functions/register_rest_route/
- WordPress metadata: https://developer.wordpress.org/reference/functions/register_post_meta/
- WooCommerce digital downloads guide: https://woocommerce.com/document/digital-downloadable-product-handling/
