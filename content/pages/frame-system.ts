import type { PageContent } from "./types";

export const frameSystemPage: PageContent = {
  slug: "frame-system",
  title: "The Altitude frame system.",
  description:
    "Fiberglass door frames engineered to identical dimensions as standard frames for direct, no-modification replacement.",
  eyebrow: "Frame system",
  intro:
    "Engineered from fiberglass to identical dimensions as standard door frames. We specialize in direct, no-modification replacement that installs faster and performs for decades.",
  related: [
    { label: "Full door system", href: "/products" },
    { label: "Door slabs", href: "/slabs" },
    { label: "Warranty", href: "/warranty" },
    { label: "For contractors", href: "/for-contractors" },
  ],
  sections: [
    {
      title: "Fiberglass door frames",
      body: "Our 4 9/16″ and 6 9/16″ fiberglass door frames have identical dimensions to standard door frames for a direct, no-modification replacement. An 11/16″ fiberglass jamb extension is available to achieve an overall depth of 5 1/4″ or 7 1/4″. Frames feature an injection-molded screw retention block for rigidity. All components are primed and painted with TruCoat.",
      image: {
        src: "/products/frame/profiles.png",
        alt: "Altitude fiberglass door frame profiles",
      },
    },
    {
      title: "High-performance sill",
      body: "Measuring only 1 1/2″ tall, our door sill achieves a higher design pressure rating while improving energy efficiency. The anodized aluminum sill cover is fully supported with an injection-molded ABS base. A durable thermal break is created with the fixed fiberglass sill riser. Sill, door sweep, and weatherstrip system have been lab tested to DP-100 water penetration resistance.",
      image: {
        src: "/products/frame/sill.png",
        alt: "Altitude sill cross-section with clear anodized aluminum",
      },
    },
    {
      title: "Fiberglass exterior trim",
      body: "Available in three distinct profiles to suit any architectural style. All trim is fiberglass, finished with TruCoat for a perfectly matched color across the entire door assembly.",
      image: {
        src: "/products/frame/trims.png",
        alt: "Altitude fiberglass exterior trim profiles",
      },
      blocks: [
        {
          type: "list",
          items: [
            "7/8″ Narrow — clean aesthetic for contemporary designs",
            "2″ Colonial — classic colonial brickmould profile",
            "3 1/2″ Craftsman — simulates 1×4 trim used on craftsman homes",
          ],
        },
      ],
    },
    {
      title: "Fiberglass French door astragal",
      body: "Our fiberglass astragal greatly improves the energy efficiency of French doors by essentially eliminating thermal bridging. Includes top and bottom neoprene gasket, QLon weatherstrip, and two solid brass flip bolts.",
      image: {
        src: "/products/frame/astragal.jpg",
        alt: "Altitude fiberglass French door astragal",
      },
    },
    {
      title: "Fiberglass simulated divided lites",
      body: "Fiberglass SDLs eliminate the color variances, paint adhesion issues, and differential expansion problems of PVC or aluminum SDLs. Available in architecturally accurate 7/8″, 1 1/4″, and 3 1/2″ wide profiles.",
      image: {
        src: "/products/frame/grilles.png",
        alt: "Altitude fiberglass simulated divided lite grille profiles",
      },
    },
    {
      title: "Fiberglass mull post",
      body: "Our 2 1/2″ fiberglass mull post allows for beautiful, energy-efficient sidelites and transoms. Installed with two self-locating shear blocks. Exterior cavity filled with closed-cell foam insulation. Interior cavity filled with reinforcement block for hinge and strike plate retention.",
      image: {
        src: "/products/frame/mull.png",
        alt: "Altitude fiberglass mull post profile",
      },
    },
  ],
};
