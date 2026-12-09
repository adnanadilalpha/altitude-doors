export const contractorBenefits = [
  {
    title: "Precision components",
    body: "Identical dimensions to standard frames for faster, cleaner installs—no field modifications.",
  },
  {
    title: "Complete system",
    body: "A coordinated assembly: fiberglass frames and slabs, matched trim, hardware, and glazing.",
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

export const contractorSpecs = [
  {
    label: "Frame depths",
    value: "4 9/16″ and 6 9/16″, identical to standard frames",
    href: "/frame-system",
  },
  {
    label: "Sill",
    value: "1 1/2″ high-performance anodized aluminum",
    href: "/frame-system",
  },
  {
    label: "The assembly",
    value: "Fiberglass frames and slabs, matched trim, hardware, and glazing",
    href: "/products",
  },
  {
    label: "Coverage",
    value: "Lifetime frame for the original homeowner. 20-year slab.",
    href: "/warranty",
  },
] as const;

export const forContractorsPage = {
  slug: "for-contractors",
  title: "Fiberglass door systems for the job site.",
  description:
    "Fiberglass entry door systems for contractors and builders. Trade quotes within 24 hours, standard frame depths, and shipping from Pueblo, Colorado.",
  eyebrow: "For contractors",
  intro:
    "Trade quotes within 24 hours. Standard frame depths, matched assemblies, and shipping from Pueblo, Colorado.",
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
