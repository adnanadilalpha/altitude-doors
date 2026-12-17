import type { Metadata } from "next";
import { SimplePage } from "@/components/content/SimplePage";
import { warrantyPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

const meta = pageMetadata({
  title: "Fiberglass Door Warranty",
  description: warrantyPage.description,
  path: "/warranty",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/warranty" },
  openGraph: meta.openGraph,
  twitter: meta.twitter,
};

export default function Page() {
  return <SimplePage page={warrantyPage} />;
}
