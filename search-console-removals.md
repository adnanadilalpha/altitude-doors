# Google Search Console — indexing fixes

Canonical host: `https://www.altitudedoors.com` (apex redirects here on Vercel).

## Not found (404)

Per [Google’s guidance](https://support.google.com/webmasters/answer/7440203#not_found_404):

- **404 is fine** when a URL was removed with no replacement — Google drops it over time.
- **Moved URLs** must **301/308** to the live page (do **not** Removals-request those).
- Avoid **soft 404s** (HTTP 200 with “not found” copy). This site returns hard **404**.

## URL blocked due to other 4xx

Per [Google’s guidance](https://support.google.com/webmasters/answer/7440203#url_error_other_4xx):

- This bucket is any **4xx that isn’t 401 / 403 / 404** (e.g. **405**, **410**).
- Junk WP URLs previously returned **410** → they showed here. They now return hard **404** (same indexing outcome; correct GSC bucket).
- `GET /api/quote` previously returned **405** → now hard **404**; `/api/` is disallowed in robots.txt.

After deploy: **Page indexing → URL blocked due to other 4xx → Validate fix**.

## Removals list (removed URLs — now 404)

Use **Search Console → Removals → New request** only if you want them dropped faster **after** URL Inspection shows **404**.

```
https://www.altitudedoors.com/shop/
https://www.altitudedoors.com/checkout/
https://www.altitudedoors.com/cart/
https://www.altitudedoors.com/account/
https://www.altitudedoors.com/slider/
https://www.altitudedoors.com/slider-test/
https://www.altitudedoors.com/qwe/
https://www.altitudedoors.com/4783-2/
https://www.altitudedoors.com/read-more/
https://www.altitudedoors.com/full-screen-gallery-slider/
https://www.altitudedoors.com/blog/
https://www.altitudedoors.com/testimonial/sdfasdf/
https://www.altitudedoors.com/nova-classic-fiberglass-glass-door/
https://www.altitudedoors.com/fiberglass-sliding-doors/
https://www.altitudedoors.com/fiberglass-siding-system/
https://www.altitudedoors.com/sliding-hardware/
https://www.altitudedoors.com/terms-conditions/
https://www.altitudedoors.com/wp-content/uploads/2023/05/Danalockv-V3.pdf
https://www.altitudedoors.com/wp-content/uploads/2024/01/Four-Panel.pdf
https://www.altitudedoors.com/wp-content/uploads/2023/06/Arched-Three-Panel.pdf
```

Also submit apex variants if GSC lists `https://altitudedoors.com/...`.

## Do **not** request removal (these 301 to real pages)

| Old URL | Goes to |
| --- | --- |
| `/why-fiberglass/` | `/about` |
| `/gallery/` | `/products` |
| `/technical-library/` | `/frame-system` |
| `/thank-you/` | `/quote/thank-you` |
| `/glazed/` `/solid/` `/installation/` | `/entry-doors` |
| `/frame-old/` | `/frame-system` |
| `/sliding-glass/` | `/glass` |
| `/four-panel-shaker/` `/two-panel-shaker/` `/slabs/modern-old/` | `/slabs` (via `proxy.ts`, one hop) |
| `/vistavue/` `/fullvue/` `/solovue/` (and other root slab slugs) | `/slabs?slab=…` (via `proxy.ts`) |
| `/slabs-old/...` | `/slabs` (via `proxy.ts`) |
| `/build-your-door-new-2026/` | `/quote` |
| `/dealer-locator/` `/fabricator-partnership/` | `/for-contractors` |
| `/fiberglass-door-manfuacturer-colorado/` | `/` |
| `/testimonial/{real-post}/` | `/about` |
| `/testimonial-category/...` | `/about` |
| `/slabs/{known-slug}/` | `/slabs?slab={slug}` (via `proxy.ts`) |
| `/slabs/{unknown-slug}/` e.g. modern, modernv2, 123-2 | `/slabs` (via `proxy.ts`) |

## Note on WordPress probe URLs (403)

`/wp-login.php`, `/xmlrpc.php`, `/wp-admin`, `/wp-json` are denied by **Vercel’s default firewall** (`403`, `x-vercel-mitigated: deny`). Those show under **Blocked due to access forbidden (403)**, not “other 4xx”. Leave as-is unless you want them changed to 404 via a custom firewall allow + app 404.

## Validate in Search Console

1. Submit sitemap `https://www.altitudedoors.com/sitemap.xml`
2. URL Inspection: `/shop` → **404**; `/gallery` → **308** → `/products`; unknown path → **404**
3. **Not found (404)** → Validate fix
4. **URL blocked due to other 4xx** → Validate fix
5. Optional Removals for the 404 list above
