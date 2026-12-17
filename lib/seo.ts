import type { Metadata } from "next";

/** Default social share image — 1200×630 (1.91:1). */
export const defaultOgImage = {
  url: "/og/default.jpg",
  width: 1200,
  height: 630,
  alt: "Altitude fiberglass entry door on a Colorado home",
} as const;

/**
 * Build page SEO fields for Next.js `metadata`.
 *
 * RankCLI’s IDE linter only detects OG/Twitter/canonical when those keys
 * appear literally in the page file — assign them explicitly:
 *
 * ```ts
 * const meta = pageMetadata({ title, description, path });
 * export const metadata: Metadata = {
 *   title: meta.title,
 *   description: meta.description,
 *   alternates: { canonical: path },
 *   openGraph: meta.openGraph,
 *   twitter: meta.twitter,
 * };
 * ```
 */
export function pageMetadata({
  title,
  description,
  path,
  index = true,
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
}): Metadata {
  const absoluteTitle = title.includes("Altitude Doors")
    ? title
    : undefined;
  const resolvedTitle = absoluteTitle ?? `${title} | Altitude Doors`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      title: resolvedTitle,
      description,
      url: path,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [defaultOgImage.url],
    },
    ...(index
      ? {}
      : { robots: { index: false, follow: false } }),
  };
}
