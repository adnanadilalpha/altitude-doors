import type { PageContent } from "./types";

export const productsPage: PageContent = {
  slug: "products",
  title: "The Altitude Door System",
  description:
    "Every Altitude fiberglass door is engineered and built to perform as one complete system—frames, slabs, finishes, hardware, and glass.",
  eyebrow: "Products",
  intro:
    "Every Altitude fiberglass door is engineered and built to perform as one complete system. Choose from a wide range of door types, glass, and finishes to suit your project.",
  sections: [
    {
      title: "One complete system",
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
          label: "Entry Doors",
          href: "/entry-doors",
          body: "Where beauty and durability meet—glazed or solid, fully customizable.",
          image: "/products/heroes/beauty-shot.jpg",
        },
        {
          label: "Frame System",
          href: "/frame-system",
          body: "Fiberglass frames in standard depths for direct, no-modification replacement.",
          image: "/products/frame/sill.png",
        },
        {
          label: "Slabs",
          href: "/slabs",
          body: "Wood warmth without warping, rotting, or maintenance.",
          image: "/products/slabs/fullvue.png",
        },
        {
          label: "Finishes",
          href: "/finishes",
          body: "TruCoat premium paint matched across the entire assembly.",
          image: "/products/finishes/swatch.png",
        },
        {
          label: "Hardware",
          href: "/hardware",
          body: "Stainless Lift-Off hinges standard; multipoint and smart lock upgrades.",
          image: "/products/hardware/allegro.png",
        },
        {
          label: "Glass",
          href: "/glass",
          body: "LoE coatings, tempered safety glass, decorative films, and enclosed blinds.",
          image: "/products/glass/rain.jpg",
        },
      ],
    },
  ],
};
