import type { Metadata } from "next";
import { AudiencePaths } from "@/components/home/AudiencePaths";
import { DoorSystem } from "@/components/home/DoorSystem";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { TrustBar } from "@/components/home/TrustBar";

export const metadata: Metadata = {
  title: {
    absolute:
      "Fiberglass Entry Doors & Complete Door Systems | Altitude Doors",
  },
  description:
    "Premium fiberglass entry doors with fiberglass frames, TruCoat finishes, glass, and hardware. Built in Pueblo, Colorado for homeowners, builders, and dealers.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Fiberglass Entry Doors & Complete Door Systems | Altitude Doors",
    description:
      "Premium fiberglass entry doors with fiberglass frames, TruCoat finishes, glass, and hardware. Built in Pueblo, Colorado for homeowners, builders, and dealers.",
    url: "/",
    images: [
      {
        url: "/home/hero-entry.jpg",
        width: 1024,
        height: 764,
        alt: "Black Altitude fiberglass entry door on a wood-and-stone Colorado home",
      },
    ],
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
