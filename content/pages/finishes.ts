import type { PageContent } from "./types";

export const truCoatColors = [
  {
    label: "Dove White",
    image: "/products/finishes/dove-white.png",
  },
  {
    label: "True White",
    image: "/products/finishes/true-white.jpg",
  },
  {
    label: "Carbon Black",
    image: "/products/finishes/carbon-black.jpg",
  },
  {
    label: "French Grey",
    image: "/products/finishes/french-grey.jpg",
  },
  {
    label: "Classic Yellow",
    image: "/products/finishes/classic-yellow.jpg",
  },
  {
    label: "Crab Apple",
    image: "/products/finishes/crab-apple.jpg",
  },
  {
    label: "Coffee",
    image: "/products/finishes/coffee.jpg",
  },
  {
    label: "Indigo",
    image: "/products/finishes/indigo.jpg",
  },
  {
    label: "Hunter Green",
    image: "/products/finishes/hunter-green.jpg",
  },
  {
    label: "Ruby Red",
    image: "/products/finishes/ruby-red.jpg",
  },
] as const;

export const finishesPage: PageContent = {
  slug: "finishes",
  title: "TruCoat finishes. Perfect match.",
  description:
    "Every Altitude door is finished with TruCoat premium paint developed specifically for fiberglass—perfectly matched across the entire assembly.",
  eyebrow: "Finishes",
  intro:
    "Every Altitude door is finished with TruCoat premium paint, developed specifically for fiberglass surfaces. Because every painted component is fiberglass, color is perfectly matched across the entire assembly.",
  related: [
    { label: "Door slabs", href: "/slabs" },
    { label: "Door frames", href: "/frame-system" },
    { label: "Entry doors", href: "/entry-doors" },
  ],
  sections: [
    {
      title: "Not just paint. A system.",
      body: "TruCoat delivers a smooth surface finish with high surface hardness, exceptional adhesion, and superior fade resistance, meeting AAMA 625 for color and gloss retention. Because every painted component of an Altitude door is made from fiberglass, tonal color variances caused by dissimilar materials are eliminated entirely. Paint on the door frame components is oven-cured to 8H pencil hardness, creating unparalleled durability that withstands harsh weather and maintains its appearance over time.",
      image: {
        src: "/products/finishes/swatch.png",
        alt: "Altitude TruCoat full color swatch",
      },
      blocks: [
        {
          type: "paragraph",
          text: "TruCoat is an environmentally friendly, low-VOC, water-based coating that surpasses traditional solvent-based coatings in both durability and sustainability.",
        },
        {
          type: "list",
          items: [
            "Low-VOC water-based coating",
            "Fade-resistant finish",
            "Perfect color match across frame, slab, and trim",
          ],
        },
      ],
    },
    {
      title: "Standard colors",
      body: "Choose from our standard TruCoat palette, or ask about custom color matching for your project.",
      links: truCoatColors.map((color) => ({
        label: color.label,
        href: "/quote",
        body: "TruCoat factory finish",
        image: color.image,
      })),
    },
    {
      title: "Custom options",
      body: "For projects requiring something beyond our standard range, Altitude offers two-tone finishes and custom colors matched to any specification.",
    },
  ],
};
