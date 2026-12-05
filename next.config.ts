import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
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
      {
        source: "/why-fiberglass",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/why-fiberglass/",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/slabs/:slug",
        destination: "/slabs?slab=:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
