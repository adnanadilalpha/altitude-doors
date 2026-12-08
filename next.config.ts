import type { NextConfig } from "next";

/** 301s for old WordPress URLs that have a clear Next.js destination. */
function permanentRedirects(
  entries: { source: string; destination: string }[],
) {
  return entries.flatMap(({ source, destination }) => {
    const base = source.replace(/\/$/, "");
    return [
      { source: base, destination, permanent: true as const },
      { source: `${base}/`, destination, permanent: true as const },
    ];
  });
}

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      ...permanentRedirects([
        // Agreed merges / aliases → live pages
        { source: "/why-fiberglass", destination: "/about" },
        { source: "/gallery", destination: "/products" },
        { source: "/technical-library", destination: "/frame-system" },
        { source: "/thank-you", destination: "/quote/thank-you" },
        { source: "/glazed", destination: "/entry-doors" },
        { source: "/solid", destination: "/entry-doors" },
        { source: "/installation", destination: "/entry-doors" },
        { source: "/frame-old", destination: "/frame-system" },
        { source: "/sliding-glass", destination: "/glass" },
        { source: "/four-panel-shaker", destination: "/slabs" },
        { source: "/two-panel-shaker", destination: "/slabs" },
        { source: "/slabs/modern-old", destination: "/slabs" },
        { source: "/build-your-door-new-2026", destination: "/quote" },
        { source: "/dealer-locator", destination: "/for-contractors" },
        { source: "/fabricator-partnership", destination: "/for-contractors" },
        {
          source: "/fiberglass-door-manfuacturer-colorado",
          destination: "/",
        },
        // Old testimonial posts → About (homepage testimonials removed)
        { source: "/testimonial/trucoat", destination: "/about" },
        { source: "/testimonial/viva-window", destination: "/about" },
        {
          source: "/testimonial/great-plains-pultrusions",
          destination: "/about",
        },
        {
          source: "/testimonial/aamco-all-american-metal-corp",
          destination: "/about",
        },
        {
          source: "/testimonial/dons-windows-doors",
          destination: "/about",
        },
        { source: "/testimonial/al-m", destination: "/about" },
        { source: "/testimonial/dave-p", destination: "/about" },
      ]),

      // Wildcard old paths
      {
        source: "/slabs-old/:path*",
        destination: "/slabs",
        permanent: true,
      },
      {
        source: "/testimonial-category/:path*",
        destination: "/about",
        permanent: true,
      },

      // Indexed slab URLs → query on /slabs until dedicated slug pages exist
      {
        source: "/slabs/:slug",
        destination: "/slabs?slab=:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
