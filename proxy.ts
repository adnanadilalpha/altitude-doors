import { NextResponse, type NextRequest } from "next/server";
import { glazedSlabs, solidSlabs } from "@/content/pages/slabs";
import { site } from "@/content/site";

const CANONICAL_ORIGIN = site.url;

const VALID_SLAB_SLUGS = new Set<string>([
  ...glazedSlabs.map((slab) => slab.slug),
  ...solidSlabs.map((slab) => slab.slug),
]);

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

/** Old WP paths → final path (slash normalized before lookup). */
const EXACT_REDIRECTS: Record<string, string> = {
  "/four-panel-shaker": "/slabs",
  "/two-panel-shaker": "/slabs",
  "/slabs/modern-old": "/slabs",
  // Root-level product URLs from the old WP site
  "/vistavue": "/slabs?slab=vistavue",
  "/fullvue": "/slabs?slab=fullvue",
  "/solovue": "/slabs?slab=solovue",
  "/peakvue": "/slabs?slab=peakvue",
  "/halfvue": "/slabs?slab=halfvue",
  "/shakervue": "/slabs?slab=shakervue",
  "/six-panel": "/slabs?slab=six-panel",
  "/four-panel": "/slabs?slab=four-panel",
  "/two-panel": "/slabs?slab=two-panel",
  "/cottage": "/slabs?slab=cottage",
  "/shaker": "/slabs?slab=shaker",
  "/five-panel-shaker": "/slabs?slab=five-panel-shaker",
  "/flush-solid": "/slabs?slab=flush-solid",
};

function normalizePathname(pathname: string) {
  return pathname.length > 1 && pathname.endsWith("/")
    ? pathname.slice(0, -1)
    : pathname;
}

function redirectOrigin(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  if (host.startsWith("localhost") || host.startsWith("127.0.0.1")) {
    const proto = request.nextUrl.protocol || "http:";
    return `${proto}//${host}`;
  }
  return CANONICAL_ORIGIN;
}

function permanentRedirect(request: NextRequest, pathWithOptionalQuery: string) {
  return NextResponse.redirect(
    new URL(pathWithOptionalQuery, redirectOrigin(request)),
    308,
  );
}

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
  const normalized = normalizePathname(pathname);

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

  const exact = EXACT_REDIRECTS[normalized];
  if (exact) {
    return permanentRedirect(request, exact);
  }

  if (normalized === "/slabs-old" || normalized.startsWith("/slabs-old/")) {
    return permanentRedirect(request, "/slabs");
  }

  if (normalized.startsWith("/slabs/")) {
    const slug = normalized.slice("/slabs/".length);
    if (slug && !slug.includes("/")) {
      return permanentRedirect(
        request,
        VALID_SLAB_SLUGS.has(slug)
          ? `/slabs?slab=${encodeURIComponent(slug)}`
          : "/slabs",
      );
    }
  }

  // With skipTrailingSlashRedirect, restore default strip for other paths
  // so /products/ still lands on /products in one hop (absolute www in prod).
  if (pathname.length > 1 && pathname.endsWith("/")) {
    const search = request.nextUrl.search;
    return permanentRedirect(request, `${normalized}${search}`);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Run on app paths so we can:
     * - 404 junk WP URLs
     * - one-hop redirect old product URLs (with or without trailing slash)
     * - strip trailing slashes after skipTrailingSlashRedirect
     * Skip Next internals and static files.
     */
    "/((?!_next/static|_next/image|_next/data|favicon.ico|.*\\..*).*)",
  ],
};
