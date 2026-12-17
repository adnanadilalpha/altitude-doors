import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { productsPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

const meta = pageMetadata({
  title: "Fiberglass Entry Door Systems",
  description: productsPage.description,
  path: "/products",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/products" },
  openGraph: meta.openGraph,
  twitter: meta.twitter,
};

export default function Page() {
  return <ProductPage page={productsPage} />;
}

