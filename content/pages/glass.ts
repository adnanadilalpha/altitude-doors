import type { PageContent } from "./types";

export const decorativeFilms = [
  {
    label: "White Matte",
    image: "/products/glass/white-matte.jpg",
  },
  {
    label: "Rain Glass",
    image: "/products/glass/rain.jpg",
  },
  {
    label: "Reeded Glass",
    image: "/products/glass/reeded.jpg",
  },
  {
    label: "Ice Forest",
    image: "/products/glass/ice-forest.jpg",
  },
  {
    label: "Big City Lights",
    image: "/products/glass/big-city.jpg",
  },
] as const;

export const glassPage: PageContent = {
  slug: "glass",
  title: "Glass options tailored to your project.",
  description:
    "Altitude glass options for light, privacy, and curb appeal—LoE coatings, tempered safety glass, decorative films, and enclosed blinds.",
  eyebrow: "Glass",
  intro:
    "The glass shapes your entryway’s light, privacy, and curb appeal. Altitude works with you to specify the exact glass style and security for your entry door.",
  sections: [
    {
      title: "Standard glazing",
      body: "Altitude fiberglass door slabs and sidelites come direct-glazed — with glass set directly into the slab at the factory as a sealed, double-pane insulated glass unit (IGU). There are no separate frames or inserts to deal with, giving our doors the cleanest look in the fiberglass door industry. Every standard unit is built with a LoE coating and tempered safety glass, so the door arrives glazed, insulated, and ready to hang.",
      image: {
        src: "/products/slabs/solovue.png",
        alt: "Altitude SoloVue glazed door with direct-set glass",
      },
    },
    {
      title: "LoE coating",
      body: "Our standard glass includes a Low-E (low-emissivity) coating — a microscopically thin, transparent layer that reflects heat while letting visible light through. The result is better comfort near the door year-round, less heat transfer, and added protection against the UV rays that fade floors and furnishings, all without changing how clear the glass looks.",
      blocks: [
        {
          type: "list",
          items: [
            "Solar-tuned LoE options including LoE-180, LoE-366, and i89",
            "3.9mm glass standard — stronger and quieter than typical 3.0mm",
            "PVB laminate options available",
          ],
        },
      ],
    },
    {
      title: "Tempered safety glass",
      body: "Every glass unit we make is tempered for strength and safety, per the industry standard for entry door glazing. Tempering makes the glass several times stronger and far more impact-resistant than ordinary glass. If the glass ever does break, it breaks into small, rounded pieces that are less likely to cause injury.",
    },
    {
      title: "Full-glass sidelites & transoms",
      body: "Our full-glass sidelites and transoms maximize both the view and the light coming through these fixed windows. Each is built as an insulated glass unit (IGU) and can be ordered double-pane or triple-pane, with solar-tuned LoE coatings selected to maximize energy performance for your project.",
    },
    {
      title: "Decorative film textures",
      body: "All of our standard door and sidelite glass can be finished with a surface-applied decorative film. These durable vinyl or polyester films add privacy and visual character while softening and diffusing the light that comes through.",
      links: decorativeFilms.map((film) => ({
        label: film.label,
        href: "/quote",
        body: "Decorative film texture",
        image: film.image,
      })),
    },
    {
      title: "Enclosed blinds between the glass",
      body: "Enclosed blinds between the glass are available as an upgrade for privacy and light control without dusting traditional blinds—sealed inside the IGU.",
    },
  ],
};
