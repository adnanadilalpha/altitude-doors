import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Thin / non-indexable surfaces
      disallow: [
        "/quote/thank-you",
        "/contact/thank-you",
        "/gone",
        "/api/",
      ],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
