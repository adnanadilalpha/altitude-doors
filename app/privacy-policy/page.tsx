import type { Metadata } from "next";
import { SimplePage } from "@/components/content/SimplePage";
import { privacyPolicyPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: privacyPolicyPage.description,
  path: "/privacy-policy",
});

export default function Page() {
  return <SimplePage page={privacyPolicyPage} />;
}
