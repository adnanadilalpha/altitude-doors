# Google Search Console — Removals request list

Use **Search Console → Removals → New request → Temporarily remove URL** (or “Clear cached URL” / outdated content) for each path below.

These URLs now return **410 Gone** on the Next site (or should after deploy). Prefer Removals **plus** waiting for the 410 to be crawled.

Base domain: `https://altitudedoors.com`

## Junk / ecommerce / test (410)

```
https://altitudedoors.com/shop/
https://altitudedoors.com/checkout/
https://altitudedoors.com/cart/
https://altitudedoors.com/account/
https://altitudedoors.com/slider/
https://altitudedoors.com/slider-test/
https://altitudedoors.com/qwe/
https://altitudedoors.com/4783-2/
https://altitudedoors.com/read-more/
https://altitudedoors.com/full-screen-gallery-slider/
https://altitudedoors.com/blog/
https://altitudedoors.com/testimonial/sdfasdf/
https://altitudedoors.com/nova-classic-fiberglass-glass-door/
https://altitudedoors.com/fiberglass-sliding-doors/
https://altitudedoors.com/fiberglass-siding-system/
https://altitudedoors.com/sliding-hardware/
```

## Legal page not on the new site yet (410)

```
https://altitudedoors.com/terms-conditions/
```

## Old PDFs not hosted on the Next site (410)

```
https://altitudedoors.com/wp-content/uploads/2023/05/Danalockv-V3.pdf
https://altitudedoors.com/wp-content/uploads/2024/01/Four-Panel.pdf
https://altitudedoors.com/wp-content/uploads/2023/06/Arched-Three-Panel.pdf
```

## Do **not** request removal (these 301 to real pages)

These stay indexed under the **new** URL after Google follows the redirect:

| Old URL | Goes to |
| --- | --- |
| `/why-fiberglass/` | `/about` |
| `/gallery/` | `/products` |
| `/technical-library/` | `/frame-system` |
| `/thank-you/` | `/quote/thank-you` |
| `/glazed/` `/solid/` `/installation/` | `/entry-doors` |
| `/frame-old/` | `/frame-system` |
| `/sliding-glass/` | `/glass` |
| `/four-panel-shaker/` `/two-panel-shaker/` `/slabs/modern-old/` | `/slabs` |
| `/slabs-old/...` | `/slabs` |
| `/build-your-door-new-2026/` | `/quote` |
| `/dealer-locator/` `/fabricator-partnership/` | `/for-contractors` |
| `/fiberglass-door-manfuacturer-colorado/` | `/` |
| `/testimonial/trucoat/` (and other real testimonial posts) | `/about` |
| `/testimonial-category/...` | `/about` |
| `/slabs/{slug}/` (e.g. fullvue) | `/slabs?slab={slug}` |

## After deploy

1. Submit updated sitemap: `https://altitudedoors.com/sitemap.xml`
2. Paste the Removals list above into GSC
3. Spot-check a few 410s and 301s with URL Inspection
