import type { Metadata } from "next";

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

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: absoluteTitle ?? `${title} | Altitude Doors`,
      description,
      url: path,
    },
    twitter: {
      title: absoluteTitle ?? `${title} | Altitude Doors`,
      description,
    },
    ...(index
      ? {}
      : { robots: { index: false, follow: false } }),
  };
}
