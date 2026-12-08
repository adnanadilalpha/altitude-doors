import { NextResponse, type NextRequest } from "next/server";

/**
 * Old WordPress / junk URLs with no replacement.
 * Return hard 404 (not 410) so Search Console buckets them under
 * “Not found (404)” instead of “URL blocked due to other 4xx”.
 * Google treats 404 and 410 the same for indexing.
 */
const GONE = new Set([
  "/shop",
  "/checkout",
  "/cart",
  "/account",
  "/slider",
  "/slider-test",
  "/qwe",
  "/4783-2",
  "/read-more",
  "/full-screen-gallery-slider",
  "/blog",
  "/testimonial/sdfasdf",
  "/nova-classic-fiberglass-glass-door",
  "/fiberglass-sliding-doors",
  "/fiberglass-siding-system",
  "/sliding-hardware",
  // Legal page not rebuilt yet — do not 301 to home
  "/terms-conditions",
  // Old indexed PDFs not hosted on the Next site
  "/wp-content/uploads/2023/05/Danalockv-V3.pdf",
  "/wp-content/uploads/2024/01/Four-Panel.pdf",
  "/wp-content/uploads/2023/06/Arched-Three-Panel.pdf",
]);

function removedResponse(request: NextRequest) {
  return NextResponse.rewrite(new URL("/gone", request.url), {
    status: 404,
    headers: {
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  // Direct /gone hits must also be 404 (not 200 / not 410).
  if (normalized === "/gone") {
    return NextResponse.rewrite(request.nextUrl, {
      status: 404,
      headers: {
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control": "public, max-age=0, must-revalidate",
      },
    });
  }

  if (GONE.has(normalized) || normalized.startsWith("/layout_tag")) {
    return removedResponse(request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/gone",
    "/gone/",
    "/shop",
    "/shop/",
    "/checkout",
    "/checkout/",
    "/cart",
    "/cart/",
    "/account",
    "/account/",
    "/slider",
    "/slider/",
    "/slider-test",
    "/slider-test/",
    "/qwe",
    "/qwe/",
    "/4783-2",
    "/4783-2/",
    "/read-more",
    "/read-more/",
    "/full-screen-gallery-slider",
    "/full-screen-gallery-slider/",
    "/blog",
    "/blog/",
    "/testimonial/sdfasdf",
    "/testimonial/sdfasdf/",
    "/nova-classic-fiberglass-glass-door",
    "/nova-classic-fiberglass-glass-door/",
    "/fiberglass-sliding-doors",
    "/fiberglass-sliding-doors/",
    "/fiberglass-siding-system",
    "/fiberglass-siding-system/",
    "/sliding-hardware",
    "/sliding-hardware/",
    "/terms-conditions",
    "/terms-conditions/",
    "/wp-content/uploads/:path*",
    "/layout_tag/:path*",
  ],
};
