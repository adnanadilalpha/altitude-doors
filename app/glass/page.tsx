import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { glassPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Glass for Fiberglass Entry Doors",
  description: glassPage.description,
  path: "/glass",
});

export default function Page() {
  return <ProductPage page={glassPage} />;
}
