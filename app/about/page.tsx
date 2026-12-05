import type { Metadata } from "next";
import { AboutAudienceClose } from "@/components/about/AboutAudienceClose";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutHowWeBuild } from "@/components/about/AboutHowWeBuild";
import { AboutMaterialProof } from "@/components/about/AboutMaterialProof";
import { AboutMission } from "@/components/about/AboutMission";
import { AboutValues } from "@/components/about/AboutValues";
import { aboutPage } from "@/content/about";

export const metadata: Metadata = {
  title: aboutPage.meta.title,
  description: aboutPage.meta.description,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `${aboutPage.meta.title} | Altitude Doors`,
    description: aboutPage.meta.description,
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-paper">
      <AboutHero />
      <AboutMission />
      <AboutMaterialProof />
      <AboutValues />
      <AboutHowWeBuild />
      <AboutAudienceClose />
    </div>
  );
}
