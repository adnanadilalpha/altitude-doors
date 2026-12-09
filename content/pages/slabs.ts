import { slabImages } from "./product-nav";
import type { PageContent } from "./types";

export type SlabCategory = "Glazed" | "Solid";

export type SlabDef = {
  slug: string;
  label: string;
  body: string;
};

export const glazedSlabs = [
  { slug: "fullvue", label: "FullVue", body: "Full-lite glazed slab." },
  { slug: "solovue", label: "SoloVue", body: "Single-lite glazed slab." },
  { slug: "peakvue", label: "PeakVue", body: "Narrow-stile full-lite slab." },
  { slug: "shakervue", label: "ShakerVue", body: "Shaker-style glazed slab." },
  { slug: "halfvue", label: "HalfVue", body: "1/2-lite glazed slab." },
  { slug: "vistavue", label: "VistaVue", body: "3/4-lite glazed slab." },
] as const satisfies readonly SlabDef[];

export const solidSlabs = [
  { slug: "six-panel", label: "Six Panel", body: "Classic six-panel solid slab." },
  { slug: "four-panel", label: "Four Panel", body: "Four-panel solid slab." },
  { slug: "two-panel", label: "Two Panel", body: "Two-panel solid slab." },
  { slug: "cottage", label: "Cottage", body: "Cottage-style solid slab." },
  { slug: "shaker", label: "Shaker", body: "Shaker solid slab." },
  {
    slug: "five-panel-shaker",
    label: "Five Panel Shaker",
    body: "Five-panel shaker solid slab.",
  },
  { slug: "flush-solid", label: "Flush", body: "Flush solid slab." },
] as const satisfies readonly SlabDef[];

export function toSlabCards(
  slabs: readonly SlabDef[],
  category: SlabCategory,
) {
  return slabs.map((slab) => ({
    slug: slab.slug,
    label: slab.label,
    body: slab.body,
    category,
    image: slabImages[slab.slug],
  }));
}

export const slabsPage: PageContent = {
  slug: "slabs",
  title: "Fiberglass door slabs.",
  description:
    "Altitude fiberglass door slabs deliver the beauty and elegance of wood without warping, rotting, or maintenance.",
  eyebrow: "Slabs",
  intro:
    "The beauty and elegance of wood without the warping, rotting, or maintenance. Altitude fiberglass slabs are built to perform for the lifetime of the home.",
  related: [
    { label: "Entry doors with glass", href: "/entry-doors#glazed" },
    { label: "Door glass", href: "/glass" },
    { label: "Finishes", href: "/finishes" },
    { label: "Door frames", href: "/frame-system" },
  ],
  sections: [
    {
      id: "glazed",
      title: "Glazed slabs",
      body: "Glazed slabs bring natural light and visual interest to any entryway. Compatible with the full range of Altitude glass options including double-pane IGUs, LoE coating, decorative glass textures, and fiberglass SDLs in three profile widths.",
      blocks: [
        {
          type: "list",
          items: [
            "All TruCoat colors plus custom options available",
            "SDL options in 7/8″, 1 1/4″, and 3 1/2″ profiles",
          ],
        },
      ],
    },
    {
      id: "solid",
      title: "Solid slabs",
      body: "Solid slabs offer maximum privacy, insulation, and security. The smooth fiberglass surface accepts any TruCoat finish.",
      blocks: [
        {
          type: "list",
          items: [
            "All TruCoat colors plus custom options available",
            "Maximum thermal performance — no glass, no thermal bridging",
          ],
        },
      ],
    },
  ],
};
