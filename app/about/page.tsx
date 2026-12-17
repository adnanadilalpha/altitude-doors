import type { Metadata } from "next";
import { AboutAudienceClose } from "@/components/about/AboutAudienceClose";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutHowWeBuild } from "@/components/about/AboutHowWeBuild";
import { AboutMaterialProof } from "@/components/about/AboutMaterialProof";
import { AboutMission } from "@/components/about/AboutMission";
import { AboutValues } from "@/components/about/AboutValues";
import { aboutPage } from "@/content/about";
import { pageMetadata } from "@/lib/seo";

const meta = pageMetadata({
  title: aboutPage.meta.title,
  description: aboutPage.meta.description,
  path: "/about",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/about" },
  openGraph: meta.openGraph,
  twitter: meta.twitter,
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutMission />
      <AboutMaterialProof />
      <AboutValues />
      <AboutHowWeBuild />
      <AboutAudienceClose />
    </>
  );
}
