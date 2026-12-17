import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { hardwarePage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

const meta = pageMetadata({
  title: "Door Hardware & Locks",
  description: hardwarePage.description,
  path: "/hardware",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/hardware" },
  openGraph: meta.openGraph,
  twitter: meta.twitter,
};

export default function Page() {
  return <ProductPage page={hardwarePage} />;
}
