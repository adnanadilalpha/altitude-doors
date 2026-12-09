export const aboutPage = {
  meta: {
    title: "Why Fiberglass Entry Doors",
    description:
      "Altitude manufactures complete fiberglass door systems in Pueblo, Colorado—frames, slabs, finishes, hardware, and glass—built on the belief that fiberglass is the superior material for entry doors.",
  },
  hero: {
    place: "Pueblo, Colorado",
    title: "Fiberglass.",
    subtitle: "The superior material for entry doors.",
    body: "Everything we design, cut, assemble, finish, and ship starts from that belief—one complete system built to outlast the opening.",
  },
  thesis: {
    lead: "We don’t sell a slab and hope the rest works.",
    body: "Altitude engineers frame, slab, trim, TruCoat finish, hardware, and glass as one matched assembly—so the door you install on day one still performs in year twenty.",
  },
  proof: {
    id: "why-fiberglass",
    eyebrow: "Why fiberglass",
    title: "Numbers that settle the material debate.",
    items: [
      {
        value: "8×",
        title: "Stronger than vinyl",
        detail: "More rigid frames—cleaner installs, fewer callbacks.",
      },
      {
        value: "6×",
        title: "Stronger than composites",
        detail: "Structure that holds where wood-plastic flexes.",
      },
      {
        value: "500×",
        title: "Less conductive than aluminum",
        detail: "Exterior temperature stays outside the home.",
      },
      {
        value: "10×",
        title: "More stable in temperature swings",
        detail: "Less expansion stress on insulated glass spacers.",
      },
      {
        value: "78%",
        title: "Less embodied energy than aluminum",
        detail: "Lower energy to manufacture versus aluminum.",
      },
    ],
  },
  system: {
    eyebrow: "The Altitude system",
    title: "Six parts. One door.",
    body: "Every opening is a complete fiberglass assembly—finished to the same standard across every component.",
    parts: [
      {
        label: "Frame",
        body: "Standard depths for direct replacement.",
        href: "/frame-system",
        image: "/products/frame/sill.png",
        alt: "Altitude high-performance sill cross-section",
      },
      {
        label: "Slab",
        body: "Glazed or solid styles without warp or rot.",
        href: "/slabs",
        image: "/products/slabs/fullvue.png",
        alt: "Altitude FullVue fiberglass door slab",
      },
      {
        label: "Finish",
        body: "TruCoat color matched across the assembly.",
        href: "/finishes",
        image: "/products/finishes/swatch.png",
        alt: "Altitude TruCoat color swatch",
      },
      {
        label: "Hardware",
        body: "Lift-Off hinges, multipoint, smart locks.",
        href: "/hardware",
        image: "/products/hardware/allegro.png",
        alt: "Altitude multipoint lock handle set",
      },
      {
        label: "Glass",
        body: "LoE, decorative films, enclosed blinds.",
        href: "/glass",
        image: "/products/glass/rain.jpg",
        alt: "Altitude decorative rain glass",
      },
      {
        label: "Entry",
        body: "The full system, ready for the opening.",
        href: "/entry-doors",
        image: "/products/heroes/beauty-shot.jpg",
        alt: "Altitude fiberglass entry door beauty shot",
      },
    ],
  },
  build: {
    eyebrow: "Made in Pueblo",
    title: "Cut. Assemble. Finish. Ship.",
    body: "CNC tolerance, fiberglass assembly, oven-cured TruCoat, and nationwide freight—from Colorado to the job site.",
    steps: [
      { label: "CNC cut", detail: "Profiles held to install-ready tolerances." },
      {
        label: "Assemble",
        detail: "Frame, slab, and trim as one fiberglass system.",
      },
      {
        label: "TruCoat",
        detail: "Factory finish matched across every painted part.",
      },
      {
        label: "Ship",
        detail: "Crated from Pueblo and sent nationwide.",
      },
    ],
    image: "/home/feature-3.png",
    alt: "Precision-built Altitude fiberglass door components",
  },
  paths: [
    {
      who: "Builders & contractors",
      title: "Protect the install.",
      body: "Standard dimensions, matched assemblies, and support that keeps crews moving.",
      href: "/for-contractors",
      cta: "Trade resources",
      image: "/home/feature-3.png",
      alt: "Precision-built Altitude fiberglass door components",
    },
    {
      who: "Homeowners",
      title: "The last door you buy.",
      body: "Factory-matched TruCoat, multipoint security, and energy that shows up on the bill.",
      href: "/quote",
      cta: "Get My Quote",
      image: "/home/feature-1.png",
      alt: "Altitude fiberglass entry door on a residential home",
    },
  ],
  close: {
    title: "Ready to put Altitude in the opening?",
    body: "We respond within 24 business hours to discuss your quote.",
    cta: "Get My Quote",
    ctaHref: "/quote",
  },
} as const;
