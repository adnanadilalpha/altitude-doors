export const productNav = [
  { label: "Overview", href: "/products" },
  { label: "Entry Doors", href: "/entry-doors" },
  { label: "Frame System", href: "/frame-system" },
  { label: "Slabs", href: "/slabs" },
  { label: "Finishes", href: "/finishes" },
  { label: "Hardware", href: "/hardware" },
  { label: "Glass", href: "/glass" },
] as const;

export const productHeroImages: Record<string, { src: string; alt: string }> = {
  products: {
    src: "/products/heroes/beauty-shot.jpg",
    alt: "Altitude fiberglass entry door on a modern home",
  },
  "entry-doors": {
    src: "/products/heroes/entry-doors.jpg",
    alt: "Altitude fiberglass entry door beauty shot",
  },
  "frame-system": {
    src: "/products/frame/sill.png",
    alt: "Altitude high-performance sill cross-section",
  },
  slabs: {
    src: "/products/heroes/slabs.jpg",
    alt: "Altitude fiberglass door slab styles",
  },
  finishes: {
    src: "/products/heroes/finishes.png",
    alt: "Altitude TruCoat full color swatch",
  },
  hardware: {
    src: "/products/hardware/allegro.png",
    alt: "Altitude multipoint lock handle set",
  },
  glass: {
    src: "/products/heroes/glass.jpg",
    alt: "Decorative rain glass with a living space visible beyond",
  },
};

export const slabImages: Record<string, string> = {
  fullvue: "/products/slabs/fullvue.png",
  solovue: "/products/slabs/solovue.png",
  peakvue: "/products/slabs/peakvue.png",
  shakervue: "/products/slabs/shakervue.jpg",
  halfvue: "/products/slabs/halfvue.png",
  vistavue: "/products/slabs/vistavue.png",
  "six-panel": "/products/slabs/six-panel.jpg",
  "four-panel": "/products/slabs/four-panel.jpg",
  "two-panel": "/products/slabs/two-panel.jpg",
  cottage: "/products/slabs/cottage.jpg",
  shaker: "/products/slabs/shaker.jpg",
  "five-panel-shaker": "/products/slabs/five-panel-shaker.jpg",
  "flush-solid": "/products/slabs/flush.jpg",
};
