import type { PageContent } from "./types";

export const entryDoorsPage: PageContent = {
  slug: "entry-doors",
  title: "Premium fiberglass entry doors.",
  description:
    "Altitude fiberglass entry doors in glazed and solid configurations with full customization of frame, finish, hardware, and glass.",
  eyebrow: "Entry doors",
  intro:
    "Built where beauty and durability meet. Available in glazed and solid configurations with full customization of frame, finish, hardware, and glass.",
  related: [
    { label: "Fiberglass door frames", href: "/frame-system" },
    { label: "Door slabs", href: "/slabs" },
    { label: "Door glass", href: "/glass" },
    { label: "Warranty", href: "/warranty" },
    { label: "Denver entry doors", href: "/fiberglass-entry-doors-denver" },
  ],
  sections: [
    {
      body: "Altitude fiberglass entry doors deliver the beauty of wood, the strength of steel, and the longevity of a material that simply does not fail. Every door is available in glazed or solid configurations with full customization of frame depth, trim profile, finish color, hardware, and glass. One complete system, finished to the same exacting standard across every component, built to look as beautiful in year twenty as it did on day one.",
      image: {
        src: "/products/heroes/door-white.jpg",
        alt: "Altitude white fiberglass entry door beauty shot",
      },
    },
    {
      id: "glazed",
      title: "Fiberglass entry doors with glass",
      body: "Bring natural light and visual depth to any entryway. Glazed entry doors are available with the full range of Altitude glass options including LoE coatings, decorative glass, and enclosed blinds between the glass.",
      image: {
        src: "/products/slabs/fullvue.png",
        alt: "Altitude FullVue glazed fiberglass door slab",
      },
      blocks: [
        {
          type: "list",
          items: [
            "Full glass customization — LoE-180, LoE-366, i89, decorative, PVB laminate",
            "3.9mm glass standard — stronger and quieter than industry-standard 3.0mm",
            "Preserve film included on all glazed doors",
            "Enclosed blinds between the glass available as an upgrade",
          ],
        },
      ],
    },
    {
      title: "Solid",
      body: "Maximum privacy, insulation, and security. The smooth fiberglass surface accepts any TruCoat finish and can be enhanced with fiberglass simulated divided lites in three profile widths.",
      image: {
        src: "/products/slabs/six-panel.jpg",
        alt: "Altitude six-panel solid fiberglass door slab",
      },
      blocks: [
        {
          type: "list",
          items: [
            "Maximum thermal performance — no thermal bridging",
            "SDL options — fiberglass simulated divided lites in 7/8″, 1 1/4″, and 3 1/2″ profiles",
            "All TruCoat colors plus custom options available",
          ],
        },
      ],
    },
    {
      title: "Technical specifications",
      blocks: [
        {
          type: "table",
          headers: ["Spec", "Detail"],
          rows: [
            ["Material", "100% fiberglass frame, trim, and slab"],
            ["Finish", "TruCoat premium — low-VOC, water-based"],
            ["Frame depths", "4 9/16″ and 6 9/16″"],
            ["Sill height", "1 1/2″ — high-performance anodized aluminum"],
            ["Glass standard", "3.9mm"],
            [
              "Hinge standard",
              "Stainless steel Lift-Off — tested to 350,000 cycles",
            ],
            ["Door prep", "5 1/2″ spaced double bore, 2 3/8″ backset"],
            ["Warranty", "Lifetime on frames"],
          ],
        },
      ],
    },
  ],
};
