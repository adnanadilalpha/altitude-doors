import type { Metadata } from "next";
import { DenverDoorsPage } from "@/components/pages/DenverDoorsPage";
import { denverPage } from "@/content/pages/denver";
import { pageMetadata } from "@/lib/seo";

const meta = pageMetadata({
  title: "Fiberglass Entry Doors in Denver",
  description: denverPage.description,
  path: "/fiberglass-entry-doors-denver",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/fiberglass-entry-doors-denver" },
  openGraph: meta.openGraph,
  twitter: meta.twitter,
};

export default function Page() {
  return <DenverDoorsPage />;
}
