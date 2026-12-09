import type { Metadata } from "next";
import { SimplePage } from "@/components/content/SimplePage";
import { warrantyPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Fiberglass Door Warranty",
  description: warrantyPage.description,
  path: "/warranty",
});

export default function Page() {
  return <SimplePage page={warrantyPage} />;
}
