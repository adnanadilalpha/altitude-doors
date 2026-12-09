import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { productsPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Fiberglass Entry Door Systems",
  description: productsPage.description,
  path: "/products",
});

export default function Page() {
  return <ProductPage page={productsPage} />;
}

