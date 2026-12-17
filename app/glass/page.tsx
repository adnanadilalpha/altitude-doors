import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { glassPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

const meta = pageMetadata({
  title: "Glass for Fiberglass Entry Doors",
  description: glassPage.description,
  path: "/glass",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/glass" },
  openGraph: meta.openGraph,
  twitter: meta.twitter,
};

export default function Page() {
  return <ProductPage page={glassPage} />;
}
