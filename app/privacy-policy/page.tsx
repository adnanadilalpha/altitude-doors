import type { Metadata } from "next";
import { SimplePage } from "@/components/content/SimplePage";
import { privacyPolicyPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

const meta = pageMetadata({
  title: "Privacy Policy",
  description: privacyPolicyPage.description,
  path: "/privacy-policy",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: meta.openGraph,
  twitter: meta.twitter,
};

export default function Page() {
  return <SimplePage page={privacyPolicyPage} />;
}
