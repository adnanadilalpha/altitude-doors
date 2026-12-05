import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { frameSystemPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Fiberglass Door Frame System",
  description: frameSystemPage.description,
  path: "/frame-system",
});

export default function Page() {
  return <ProductPage page={frameSystemPage} />;
}
