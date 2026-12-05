import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { entryDoorsPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Fiberglass Entry Doors",
  description: entryDoorsPage.description,
  path: "/entry-doors",
});

export default function Page() {
  return <ProductPage page={entryDoorsPage} />;
}
