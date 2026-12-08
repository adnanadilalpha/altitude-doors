import { NextResponse, type NextRequest } from "next/server";

/**
 * Old WordPress / junk URLs with no replacement — return 410 Gone
 * so Google drops them instead of soft-404 → home.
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

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  if (GONE.has(normalized) || normalized.startsWith("/layout_tag")) {
    return NextResponse.rewrite(new URL("/gone", request.url), {
      status: 410,
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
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
