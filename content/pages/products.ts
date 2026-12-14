import type { PageContent } from "./types";

export const productsPage: PageContent = {
  slug: "products",
  title: "Fiberglass entry door systems.",
  description:
    "Fiberglass entry door systems engineered as one assembly—fiberglass frames, door slabs, TruCoat finishes, hardware, and glass.",
  related: [
    { label: "Warranty coverage", href: "/warranty" },
    { label: "For contractors", href: "/for-contractors" },
    { label: "Denver entry doors", href: "/fiberglass-entry-doors-denver" },
    { label: "Entry doors", href: "/entry-doors" },
  ],
  eyebrow: "Products",
  intro:
    "Every Altitude fiberglass door is engineered and built to perform as one complete system. Choose from a wide range of door types, glass, and finishes to suit your project.",
  sections: [
    {
      title: "Complete fiberglass entry door systems",
      body: "Altitude fiberglass entry doors deliver the beauty of wood, the strength of steel, and the longevity of a material that will endure. Every door is available in glazed or solid configurations with customizable frame depth, trim profile, finish color, hardware, and glass. One complete system, finished to the same exacting standard across every component, built to look as beautiful in year twenty as it did on day one.",
      image: {
        src: "/products/heroes/system.png",
        alt: "Altitude Builder Vue door assembly cross-section",
      },
    },
    {
      title: "System components",
      links: [
        {
          label: "Fiberglass entry doors",
          href: "/entry-doors",
          body: "Glazed or solid entry doors, with full customization of frame, finish, hardware, and glass.",
          image: "/products/heroes/beauty-shot.jpg",
        },
        {
          label: "Fiberglass door frames",
          href: "/frame-system",
          body: "Fiberglass frames in standard depths for direct, no-modification replacement.",
          image: "/products/frame/sill.png",
        },
        {
          label: "Fiberglass door slabs",
          href: "/slabs",
          body: "Wood warmth without warping, rotting, or maintenance.",
          image: "/products/slabs/fullvue.png",
        },
        {
          label: "Door finishes",
          href: "/finishes",
          body: "TruCoat premium paint matched across the entire assembly.",
          image: "/products/finishes/swatch.png",
        },
        {
          label: "Door hardware",
          href: "/hardware",
          body: "Stainless Lift-Off hinges standard; multipoint and smart lock upgrades.",
          image: "/products/hardware/allegro.png",
        },
        {
          label: "Door glass",
          href: "/glass",
          body: "LoE coatings, tempered safety glass, decorative films, and enclosed blinds for fiberglass entry doors.",
          image: "/products/glass/rain.jpg",
        },
      ],
    },
  ],
};
