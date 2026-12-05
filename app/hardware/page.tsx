import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { hardwarePage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Door Hardware & Locks",
  description: hardwarePage.description,
  path: "/hardware",
});

export default function Page() {
  return <ProductPage page={hardwarePage} />;
}
