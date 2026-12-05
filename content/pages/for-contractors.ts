export const contractorBenefits = [
  {
    title: "Precision components",
    body: "Identical dimensions to standard frames for faster, cleaner installs—no field modifications.",
  },
  {
    title: "Complete system",
    body: "Frame, slab, trim, hardware, and glass shipped as one matched assembly.",
  },
  {
    title: "Reliable delivery",
    body: "Orders ship from Pueblo, Colorado straight to your project site.",
  },
  {
    title: "Expert support",
    body: "We help you spec the right door before, during, and after the sale.",
  },
] as const;

export const contractorSteps = [
  {
    step: "01",
    title: "Browse and spec",
    body: "Explore the full door system and request the details you need for the opening.",
  },
  {
    step: "02",
    title: "Request a trade quote",
    body: "We respond within 24 business hours to discuss requirements and lead times.",
  },
  {
    step: "03",
    title: "Receive and install",
    body: "Orders ship from Pueblo as a precision-matched assembly ready for the crew.",
  },
  {
    step: "04",
    title: "Move to the next job",
    body: "Zero callbacks, happy clients, reputation intact.",
  },
] as const;

export const forContractorsPage = {
  slug: "for-contractors",
  title: "Built for the job site.",
  description:
    "Altitude fiberglass door systems for builders and contractors—standard dimensions, matched assemblies, and shipping from Pueblo, Colorado.",
  eyebrow: "For contractors",
  intro:
    "Standard dimensions, matched assemblies, and shipping from Pueblo that keeps crews moving. Spec once—install clean.",
  heroImage: {
    src: "/home/feature-3.png",
    alt: "Precision-built Altitude fiberglass door components",
  },
  systemImage: {
    src: "/products/heroes/system.png",
    alt: "Altitude Builder Vue door assembly cross-section",
  },
  installImage: {
    src: "/products/heroes/beauty-shot.jpg",
    alt: "Installed Altitude fiberglass entry door on a modern home",
  },
} as const;
