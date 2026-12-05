import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductPage } from "@/components/products/ProductPage";
import { slabsPage } from "@/content/pages";

export const metadata: Metadata = {
  title: "Fiberglass Door Slabs | Styles & Profiles",
  description: slabsPage.description,
  alternates: {
    canonical: "/slabs",
  },
  openGraph: {
    title: "Fiberglass Door Slabs | Altitude Doors",
    description: slabsPage.description,
  },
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
