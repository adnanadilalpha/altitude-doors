import type { Metadata } from "next";
import { DenverDoorsPage } from "@/components/pages/DenverDoorsPage";
import { denverPage } from "@/content/pages/denver";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Fiberglass Entry Doors in Denver",
  description: denverPage.description,
  path: "/fiberglass-entry-doors-denver",
});

export default function Page() {
  return <DenverDoorsPage />;
}
