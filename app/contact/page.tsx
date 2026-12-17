import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/ContactPage";
import { contactPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

const meta = pageMetadata({
  title: "Contact Altitude Doors for Quotes & Support",
  description: contactPage.description,
  path: "/contact",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/contact" },
  openGraph: meta.openGraph,
  twitter: meta.twitter,
};

export default function Page() {
  return <ContactPage />;
}
