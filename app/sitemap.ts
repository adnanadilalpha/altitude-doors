import type { MetadataRoute } from "next";
import { nav, site } from "@/content/site";

const staticRoutes: string[] = [
  "/",
  "/products",
  "/entry-doors",
  "/frame-system",
  "/slabs",
  "/finishes",
  "/hardware",
  "/glass",
  "/for-contractors",
  "/fiberglass-entry-doors-denver",
  "/about",
  "/contact",
  "/quote",
  "/warranty",
  "/privacy-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const fromNav = nav.flatMap((item) => {
    const routes: string[] = [item.href];
    if ("children" in item && item.children) {
      routes.push(...item.children.map((child) => child.href));
    }
    return routes;
  });

  const paths = [...new Set([...staticRoutes, ...fromNav])];

  return paths.map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority:
      path === "/" ? 1 : path === "/quote" || path === "/products" ? 0.9 : 0.7,
  }));
}
