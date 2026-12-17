import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductPage } from "@/components/products/ProductPage";
import { slabsPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

const meta = pageMetadata({
  title: "Fiberglass Door Slabs",
  description: slabsPage.description,
  path: "/slabs",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/slabs" },
  openGraph: meta.openGraph,
  twitter: meta.twitter,
};

type PageProps = {
  searchParams: Promise<{ slab?: string | string[] }>;
};

async function SlabsProductPage({
  searchParams,
}: {
  searchParams: Promise<{ slab?: string | string[] }>;
}) {
  const params = await searchParams;
  const slabParam = params.slab;
  const initialSlabSlug = Array.isArray(slabParam)
    ? slabParam[0]
    : (slabParam ?? null);

  return <ProductPage page={slabsPage} initialSlabSlug={initialSlabSlug} />;
}

export default function Page({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<ProductPage page={slabsPage} />}>
      <SlabsProductPage searchParams={searchParams} />
    </Suspense>
  );
}
