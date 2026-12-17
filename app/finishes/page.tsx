import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { finishesPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

const meta = pageMetadata({
  title: "TruCoat Door Finishes & Colors",
  description: finishesPage.description,
  path: "/finishes",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/finishes" },
  openGraph: meta.openGraph,
  twitter: meta.twitter,
};

export default function Page() {
  return <ProductPage page={finishesPage} />;
}
