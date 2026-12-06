# Altitude Doors — route & link inventory

- **Ran:** 2026-12-05
- **Next.js:** 16.5.0 (`package.json`)
- **Router:** App Router only (`app/`). No `pages/` router tree. No `src/app`. No `middleware.ts` / `middleware.js`.
- **Scope:** Read-only inspection. Application code was not changed.

---

## 1. Routes

| route | file | type | title/metadata present | linked from |
| --- | --- | --- | --- | --- |
| `/` | `app/page.tsx` | static | yes | Header/Footer logos; `app/quote/thank-you/page.tsx`; `app/contact/thank-you/page.tsx`; home CTAs |
| `/products` | `app/products/page.tsx` | static | yes | `content/site.ts` nav; `content/pages/product-nav.ts`; Header; Footer products; Hero; DoorSystem; ContractorsPage; thank-you pages; not-found; QuoteCta menu; sitemap |
| `/entry-doors` | `app/entry-doors/page.tsx` | static | yes | nav children; product-nav; Footer products; products content links; about values; DoorSystem (via product pages nav) |
| `/frame-system` | `app/frame-system/page.tsx` | static | yes | nav; product-nav; Footer; `content/about.ts`; DoorSystem; products content |
| `/slabs` | `app/slabs/page.tsx` | static | yes | nav; product-nav; Footer; about; DoorSystem; products content; also receives rewrite targets via redirect `/slabs/:slug` → `?slab=` |
| `/finishes` | `app/finishes/page.tsx` | static | yes | nav; product-nav; Footer; about; DoorSystem; products content |
| `/hardware` | `app/hardware/page.tsx` | static | yes | nav; product-nav; Footer; about; DoorSystem; products content |
| `/glass` | `app/glass/page.tsx` | static | yes | nav; product-nav; Footer; about; DoorSystem; products content |
| `/for-contractors` | `app/for-contractors/page.tsx` | static | yes | nav; footerLinks; AudiencePaths; about paths |
| `/about` | `app/about/page.tsx` | static | yes | nav; footerLinks; DoorSystem; permanent redirect from `/why-fiberglass` |
| `/contact` | `app/contact/page.tsx` | static | yes | nav; footerLinks; ContractorsPage |
| `/quote` | `app/quote/page.tsx` | static | yes | Header mobile quote link; QuoteCta; MobileCtaBar; Footer CTA; many page CTAs (ProductClose, ProductPage, AboutHero, ContractorsPage, SimplePage, SlabGallery, DoorSystem, AudiencePaths, glass/finishes/about content, not-found); sitemap |
| `/warranty` | `app/warranty/page.tsx` | static | yes | footerLinks; DoorSystem |
| `/privacy-policy` | `app/privacy-policy/page.tsx` | static | yes | footerLinks |
| `/quote/thank-you` | `app/quote/thank-you/page.tsx` | static | yes | `components/forms/QuoteForm.tsx` `router.push`; `HomeQuoteForm.tsx` `router.push` (no public nav Link) |
| `/contact/thank-you` | `app/contact/thank-you/page.tsx` | static | yes | `components/forms/ContactForm.tsx` `router.push` (no public nav Link) |
| `/api/quote` | `app/api/quote/route.ts` | route-handler | n/a (API) | `fetch` from QuoteForm, HomeQuoteForm, ContactForm |
| `/sitemap.xml` | `app/sitemap.ts` | sitemap | n/a | referenced by `app/robots.ts` |
| `/robots.txt` | `app/robots.ts` | robots | n/a | crawlers / Search Console |
| *(404 UI)* | `app/not-found.tsx` | not-found | **no** (inherits site-wide layout title only) | Next.js unmatched routes |

**Root layout (not a route):** `app/layout.tsx` — site-wide `metadata` + `metadataBase` + `alternates.canonical: "/"`.

**Absent (searched, not found):** route groups `(…)`, parallel `@` slots, intercepting `(.)` routes, `loading.tsx`, `error.tsx`, `template.tsx`, `default.tsx`, `opengraph-image`, `icon` route handlers, `manifest`, `generateStaticParams`, `generateMetadata`, Pages Router.

---

## 2. Internal hrefs

Normalized without trailing slash / hash for route matching. Hash-only targets noted as in-page anchors.

| href | source file(s) | resolved route or BROKEN | notes |
| --- | --- | --- | --- |
| `/` | `components/site/Header.tsx`, `Footer.tsx`, thank-you pages | `/` | |
| `/products` | Header/Footer via nav & product lists; `Hero.tsx`; `DoorSystem.tsx`; `ContractorsPage.tsx`; thank-you pages; `not-found.tsx`; `quote/page.tsx`; `content/site.ts`; `product-nav.ts`; sitemap | `/products` | |
| `/entry-doors` | `content/site.ts`; `product-nav.ts`; `content/pages/products.ts`; `content/about.ts`; Header/Footer | `/entry-doors` | |
| `/frame-system` | same pattern + `DoorSystem.tsx` | `/frame-system` | |
| `/slabs` | same pattern + `DoorSystem.tsx` | `/slabs` | Query `?slab=` used by page; not a separate route |
| `/finishes` | same pattern + `DoorSystem.tsx` | `/finishes` | |
| `/hardware` | same pattern + `DoorSystem.tsx` | `/hardware` | |
| `/glass` | same pattern + `DoorSystem.tsx` | `/glass` | |
| `/for-contractors` | nav; footer; `AudiencePaths.tsx`; `content/about.ts` | `/for-contractors` | |
| `/about` | nav; footer; `DoorSystem.tsx` | `/about` | Also redirect destination of `/why-fiberglass` |
| `/contact` | nav; footer; `ContractorsPage.tsx` | `/contact` | |
| `/quote` | Header; QuoteCta; MobileCtaBar; Footer; ProductClose; ProductPage; AboutHero; AboutAudienceClose; ContractorsPage; SimplePage; SlabGallery; DoorSystem; AudiencePaths; glass/finishes/about content; not-found | `/quote` | Primary CTA |
| `/warranty` | `content/site.ts` footerLinks; `DoorSystem.tsx` | `/warranty` | |
| `/privacy-policy` | `content/site.ts` footerLinks | `/privacy-policy` | |
| `/quote/thank-you` | `QuoteForm.tsx`, `HomeQuoteForm.tsx` (`router.push`) | `/quote/thank-you` | Disallowed in robots |
| `/contact/thank-you` | `ContactForm.tsx` (`router.push`) | `/contact/thank-you` | Disallowed in robots |
| `/api/quote` | forms `fetch("/api/quote")` | `/api/quote` | POST handler |
| `#main` | `app/layout.tsx` | in-page anchor | Skip link; `id="main"` on `<main>` |
| `#quote` | `components/home/Hero.tsx` | in-page anchor | Targets `id="quote"` on `Process.tsx` (home) |
| `#why-fiberglass` | `components/about/AboutHero.tsx` | in-page anchor | Targets `id` from `content/about.ts` `proof.id` via `AboutMaterialProof` |
| `/products` (system nav) | `ProductSystemNav.tsx` via `productNav` | `/products` etc. | |
| dynamic `item.href` / `child.href` / `link.href` / `path.href` / `block.href` / `close.ctaHref` | Header, Footer, ProductPage, SimplePage, AboutValues, AboutAudienceClose | resolves to paths above | Sourced from `content/site.ts`, `content/about.ts`, `content/pages/*` |

**Broken internal links:** none found among app path hrefs (after normalizing trailing slashes; hashes ignored for route match).

**Redirect-only paths (not app pages):** see §4. Linking to `/why-fiberglass` in the app was not found; only `next.config.ts` defines it. Old `/slabs/:slug` URLs redirect into `/slabs?slab=:slug`.

---

## 3. External links

| href | source file | notes |
| --- | --- | --- |
| `https://calendly.com/altitudedoors/30min` | `content/site.ts` (`bookCallHref`); QuoteCta; MobileCtaBar; ProductClose; ProductPage; ContractorsPage; AudiencePaths; Process; SimplePage; SlabGallery; about close; contact thank-you; quote page | Book a Call |
| `tel:+17197338444` | `content/site.ts` (`phoneHref`); Header; Footer; ContactPage data; thank-you pages | Phone |
| `mailto:info@altitudedoors.com` | `content/site.ts` (`emailHref`); Footer; ContactPage; ContractorsPage; SimplePage; mail templates | Email |
| `https://altitudedoors.com` | `content/site.ts` (`url`); used by sitemap, robots, `metadataBase`, JSON-LD | Canonical site origin (https, not http) |
| `https://www.googletagmanager.com/ns.html?id=…` | `components/analytics/Analytics.tsx` | GTM noscript |
| `https://www.googletagmanager.com/gtm.js` / `gtag/js` | loaded via `@next/third-parties` in Analytics | GTM + Google Ads |
| `https://api.resend.com/emails` | `lib/mail.ts` | Server-side email API (not a user-facing link) |
| `https://schema.org` | `app/layout.tsx` JSON-LD `@context` | Structured data, not navigation |
| `policies.google.com/privacy` | `content/pages/privacy-policy.ts` (plain text in body) | Not an `<a href>`; mentioned in copy |
| `tools.google.com/dlpage/gaoptout` | `content/pages/privacy-policy.ts` (plain text) | Not an `<a href>` |

**Flagged leftover brands / insecure site URLs:** none found for `http://altitudedoors.com`, `www.altitudedoors.com` as hrefs, `Nova`, `wp-content`, or `.pdf` paths in app/content/components.

---

## 4. Redirects & rewrites

| source | destination | permanent? | defined in |
| --- | --- | --- | --- |
| `/why-fiberglass` | `/about` | yes | `next.config.ts` `redirects()` |
| `/why-fiberglass/` | `/about` | yes | `next.config.ts` `redirects()` |
| `/slabs/:slug` | `/slabs?slab=:slug` | yes | `next.config.ts` `redirects()` |

**Rewrites:** none configured.

---

## 5. Broken links & missing metadata

### Broken internal links
None detected for discovered app routes.

### Pages missing unique metadata
| file | notes |
| --- | --- |
| `app/not-found.tsx` | No `metadata` / `generateMetadata`. Only inherits root layout site-wide defaults. |

All other `page.tsx` files export their own `title` + `description` (directly or via `pageMetadata()` in `lib/seo.ts`). Thank-you pages also set `robots: { index: false, follow: false }`.

---

## 6. Dynamic routes & `generateStaticParams`

**App dynamic segments (`[slug]`, `[...slug]`, `[[...slug]]`):** none present under `app/` (former `app/slabs/[slug]` removed; replaced by query on `/slabs`).

**`generateStaticParams`:** not used anywhere in the repo.

### Slab slugs (data only — served as `/slabs?slab=<slug>` after redirect from `/slabs/<slug>`)

From `content/pages/slabs.ts` + `content/pages/product-nav.ts` `slabImages`:

| slug | legacy path (redirects) | query path |
| --- | --- | --- |
| `fullvue` | `/slabs/fullvue` → | `/slabs?slab=fullvue` |
| `solovue` | `/slabs/solovue` → | `/slabs?slab=solovue` |
| `peakvue` | `/slabs/peakvue` → | `/slabs?slab=peakvue` |
| `shakervue` | `/slabs/shakervue` → | `/slabs?slab=shakervue` |
| `halfvue` | `/slabs/halfvue` → | `/slabs?slab=halfvue` |
| `vistavue` | `/slabs/vistavue` → | `/slabs?slab=vistavue` |
| `six-panel` | `/slabs/six-panel` → | `/slabs?slab=six-panel` |
| `four-panel` | `/slabs/four-panel` → | `/slabs?slab=four-panel` |
| `two-panel` | `/slabs/two-panel` → | `/slabs?slab=two-panel` |
| `cottage` | `/slabs/cottage` → | `/slabs?slab=cottage` |
| `shaker` | `/slabs/shaker` → | `/slabs?slab=shaker` |
| `five-panel-shaker` | `/slabs/five-panel-shaker` → | `/slabs?slab=five-panel-shaker` |
| `flush-solid` | `/slabs/flush-solid` → | `/slabs?slab=flush-solid` |

---

## 7. Sitemap vs robots notes

- **Sitemap paths** (`app/sitemap.ts`): `/`, `/products`, `/entry-doors`, `/frame-system`, `/slabs`, `/finishes`, `/hardware`, `/glass`, `/for-contractors`, `/about`, `/contact`, `/quote`, `/warranty`, `/privacy-policy` (plus deduped nav children — same set).
- **Not in sitemap:** `/quote/thank-you`, `/contact/thank-you`, `/api/quote`.
- **Robots disallow:** `/quote/thank-you`, `/contact/thank-you`.

---

## 8. Images / migration assets

- Product and home images live under `public/products/**` and `public/home/**` (local paths, not `wp-content`).
- No `/wp-content/` URL references and no PDF links found in TS/TSX content or components.
- Brand icons referenced from root metadata: `/brand/favicon-*.png`, `/brand/apple-touch-icon.png`, `/brand/logo-light.png`.
