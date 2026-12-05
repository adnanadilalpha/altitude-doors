import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/ContactPage";
import { contactPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Altitude Doors",
  description: contactPage.description,
  path: "/contact",
});

export default function Page() {
  return <ContactPage />;
}
