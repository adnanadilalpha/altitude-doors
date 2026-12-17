import type { Metadata } from "next";
import { AudiencePaths } from "@/components/home/AudiencePaths";
import { DoorSystem } from "@/components/home/DoorSystem";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { TrustBar } from "@/components/home/TrustBar";
import { defaultOgImage } from "@/lib/seo";

const homeTitle = "Fiberglass Entry Doors & Systems | Altitude Doors";

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
  description:
    "Premium fiberglass entry doors with fiberglass frames, TruCoat finishes, glass, and hardware. Built in Pueblo, Colorado for homeowners, builders, and dealers.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    title: homeTitle,
    description:
      "Premium fiberglass entry doors with fiberglass frames, TruCoat finishes, glass, and hardware. Built in Pueblo, Colorado for homeowners, builders, and dealers.",
    url: "/",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description:
      "Premium fiberglass entry doors with fiberglass frames, TruCoat finishes, glass, and hardware. Built in Pueblo, Colorado.",
    images: [defaultOgImage.url],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <DoorSystem />
      <AudiencePaths />
      <Process />
    </>
  );
}
