import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { entryDoorsPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

const meta = pageMetadata({
  title: "Fiberglass Entry Doors",
  description: entryDoorsPage.description,
  path: "/entry-doors",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/entry-doors" },
  openGraph: meta.openGraph,
  twitter: meta.twitter,
};

export default function Page() {
  return <ProductPage page={entryDoorsPage} />;
}
