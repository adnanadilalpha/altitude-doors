import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { finishesPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "TruCoat Door Finishes & Colors",
  description: finishesPage.description,
  path: "/finishes",
});

export default function Page() {
  return <ProductPage page={finishesPage} />;
}
