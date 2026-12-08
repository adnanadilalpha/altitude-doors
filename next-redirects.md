# Altitude Doors: old WordPress URLs to new Next.js routes

## 1. next.config.ts

```ts
const nextConfig = {
  trailingSlash: true, // old site URLs all end in "/"
  async redirects() {
    return [
      // Old pages with no exact new route
      { source: '/why-fiberglass', destination: '/about/', permanent: true }, // agreed with Nathan 12/4: Why Fiberglass content merges into About. Point the ads sitelink to /about/ too.
      { source: '/gallery', destination: '/products/', permanent: true }, // gallery removed until real project photos exist (12/4)
      { source: '/technical-library', destination: '/frame-system/', permanent: true }, // technical library moves into the Pull System area (12/4). Confirm /frame-system/ is that page.
      { source: '/thank-you', destination: '/quote/thank-you/', permanent: true },

      // Old aliases and drafts
      { source: '/glazed', destination: '/entry-doors/', permanent: true },
      { source: '/solid', destination: '/entry-doors/', permanent: true },
      { source: '/installation', destination: '/entry-doors/', permanent: true },
      { source: '/frame-old', destination: '/frame-system/', permanent: true },
      { source: '/sliding-glass', destination: '/glass/', permanent: true },
      { source: '/four-panel-shaker', destination: '/slabs/', permanent: true },
      { source: '/two-panel-shaker', destination: '/slabs/', permanent: true },
      { source: '/slabs/modern-old', destination: '/slabs/', permanent: true },
      { source: '/slabs-old/:path*', destination: '/slabs/', permanent: true },
      { source: '/build-your-door-new-2026', destination: '/quote/', permanent: true },
      { source: '/dealer-locator', destination: '/for-contractors/', permanent: true },
      { source: '/fabricator-partnership', destination: '/for-contractors/', permanent: true },
      { source: '/fiberglass-door-manfuacturer-colorado', destination: '/', permanent: true },

      // Real testimonials (not the test one, see 410 list)
      { source: '/testimonial/trucoat', destination: '/about/', permanent: true },
      { source: '/testimonial/viva-window', destination: '/about/', permanent: true },
      { source: '/testimonial/great-plains-pultrusions', destination: '/about/', permanent: true },
      { source: '/testimonial/aamco-all-american-metal-corp', destination: '/about/', permanent: true },
      { source: '/testimonial/dons-windows-doors', destination: '/about/', permanent: true },
      { source: '/testimonial/al-m', destination: '/about/', permanent: true },
      { source: '/testimonial/dave-p', destination: '/about/', permanent: true },
      { source: '/testimonial-category/:path*', destination: '/about/', permanent: true },

      // Slabs: REMOVE this once real /slabs/[slug] pages exist (recommended)
      // { source: '/slabs/:slug', destination: '/slabs?slab=:slug', permanent: true },
    ];
  },
};
export default nextConfig;
```

## 2. Pages to build instead of redirecting (recommended)

- `/slabs/[slug]/` with generateStaticParams for the 13 slab slugs (peakvue, fullvue, solovue, vistavue, halfvue, shakervue, shaker, six-panel, four-panel, cottage, five-panel-shaker, flush-solid, two-panel). All indexed on the old site and the easiest keywords.
- `/terms-conditions/` (indexed legal page; legal pages shouldn't redirect).

## 3. Return 410 Gone (junk, never redirect these to home)

Put in `proxy.ts` (Next 16 name for middleware):

```ts
import { NextResponse, type NextRequest } from 'next/server';

const GONE = [
  '/shop', '/checkout', '/cart', '/account', '/slider', '/slider-test', '/qwe',
  '/4783-2', '/read-more', '/full-screen-gallery-slider', '/blog',
  '/testimonial/sdfasdf', '/nova-classic-fiberglass-glass-door',
  '/fiberglass-sliding-doors', '/fiberglass-siding-system', '/sliding-hardware',
];

export function proxy(req: NextRequest) {
  const p = req.nextUrl.pathname.replace(/\/$/, '');
  if (GONE.includes(p) || p.startsWith('/layout_tag')) {
    return new NextResponse('Gone', { status: 410 });
  }
}
```

## 4. Old PDFs (indexed): copy into public/ at the same paths

- public/wp-content/uploads/2023/05/Danalockv-V3.pdf
- public/wp-content/uploads/2024/01/Four-Panel.pdf
- public/wp-content/uploads/2023/06/Arched-Three-Panel.pdf

## 5. Already matching, no redirect needed

/, /products/, /entry-doors/, /frame-system/, /slabs/, /finishes/, /hardware/, /glass/, /for-contractors/, /about/, /contact/, /quote/, /warranty/, /privacy-policy/

## 6. Also

- app/not-found.tsx needs its own title (noindex).
- Host level: http:// and www. must 301 to https://altitudedoors.com/

## 7. Decisions from the Dec 4 call with Nathan (applied above)

- Why Fiberglass merges into About, so /why-fiberglass/ stays a 301 to /about/. Update the Google Ads sitelink to /about/.
- Technical library lives in the Pull System area, so /technical-library/ 301s there. Keep the technical PDFs linked from that section.
- Gallery is removed until there are real project photos; /gallery/ 301s to /products/.
- Remove the Nova-branded PDF. If it was indexed, return 410 for its URL rather than copying it into public/.
- Dealer login stays for partners but must be kept out of Google: add `robots: { index: false, follow: false }` in that route's metadata and an `X-Robots-Tag: noindex` header, and leave it out of sitemap.ts.
