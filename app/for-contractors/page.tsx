import type { Metadata } from "next";
import { ContractorsPage } from "@/components/pages/ContractorsPage";
import { forContractorsPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Fiberglass Entry Doors for Contractors",
  description: forContractorsPage.description,
  path: "/for-contractors",
});

export default function Page() {
  return <ContractorsPage />;
}
