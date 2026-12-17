import type { Metadata } from "next";
import { ContractorsPage } from "@/components/pages/ContractorsPage";
import { forContractorsPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

const meta = pageMetadata({
  title: "Fiberglass Entry Doors for Contractors",
  description: forContractorsPage.description,
  path: "/for-contractors",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/for-contractors" },
  openGraph: meta.openGraph,
  twitter: meta.twitter,
};

export default function Page() {
  return <ContractorsPage />;
}
