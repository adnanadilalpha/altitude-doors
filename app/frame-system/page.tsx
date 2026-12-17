import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { frameSystemPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

const meta = pageMetadata({
  title: "Fiberglass Door Frames",
  description: frameSystemPage.description,
  path: "/frame-system",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/frame-system" },
  openGraph: meta.openGraph,
  twitter: meta.twitter,
};

export default function Page() {
  return <ProductPage page={frameSystemPage} />;
}
