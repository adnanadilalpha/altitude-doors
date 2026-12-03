import type { Metadata } from "next";
import { AudiencePaths } from "@/components/home/AudiencePaths";
import { DoorSystem } from "@/components/home/DoorSystem";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { Testimonials } from "@/components/home/Testimonials";
import { TrustBar } from "@/components/home/TrustBar";

export const metadata: Metadata = {
  title: "Altitude Doors | Fiberglass Door Systems in Pueblo, Colorado",
  description:
    "Premium fiberglass entry door systems manufactured in Pueblo, Colorado. Complete fiberglass frames, slabs, TruCoat finishes, hardware, and glass with nationwide shipping and a lifetime frame warranty.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <DoorSystem />
      <AudiencePaths />
      <Testimonials />
      <Process />
    </>
  );
}
