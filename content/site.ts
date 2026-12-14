export const site = {
  name: "Altitude Doors",
  legalName: "Altitude Doors",
  tagline: "Fiberglass Door Systems in Pueblo, Colorado",
  phone: "719-733-8444",
  phoneHref: "tel:+17197338444",
  bookCallHref: "https://calendly.com/altitudedoors/30min",
  email: "info@altitudedoors.com",
  emailHref: "mailto:info@altitudedoors.com",
  // Canonical host is www — apex redirects there on Vercel.
  url: "https://www.altitudedoors.com",
  location: {
    city: "Pueblo",
    region: "CO",
    country: "US",
  },
  hours: "Monday–Friday, 9am–4pm MST",
} as const;

export const nav = [
  {
    label: "Products",
    href: "/products",
    children: [
      {
        label: "Entry Doors",
        href: "/entry-doors",
        description: "Glazed and solid systems",
      },
      {
        label: "Frame System",
        href: "/frame-system",
        description: "Fiberglass frames & trim",
      },
      {
        label: "Slabs",
        href: "/slabs",
        description: "Styles for every opening",
      },
      {
        label: "Finishes",
        href: "/finishes",
        description: "TruCoat color match",
      },
      {
        label: "Hardware",
        href: "/hardware",
        description: "Hinges, locks, smart options",
      },
      {
        label: "Glass",
        href: "/glass",
        description: "LoE, decorative, blinds",
      },
    ],
  },
  { label: "For Contractors", href: "/for-contractors" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLinks = [
  { label: "About", href: "/about" },
  { label: "For Contractors", href: "/for-contractors" },
  { label: "Denver entry doors", href: "/fiberglass-entry-doors-denver" },
  { label: "Contact", href: "/contact" },
  { label: "Warranty", href: "/warranty" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  {
    label: "Dealer Login",
    href: "https://wdq.altitudedoors.com/dealers/",
  },
] as const;

export const testimonials = [
  {
    quote:
      "We had a great experience and loved how easy it was to get a custom color with the factory finish. The door looks awesome!",
    name: "Jane K.",
    place: "Lincoln, NE",
  },
  {
    quote:
      "We wanted to offer our customers the best fiberglass doors available and the doors Altitude supplies us are hands down the best doors out there.",
    name: "Eric P.",
    place: "Viva Doors",
  },
  {
    quote:
      "We love our new door. The multipoint lock hardware provides a sense of security that we did not have with our previous door.",
    name: "Francine V.",
    place: "Omaha, NE",
  },
] as const;

export const systemPillars = [
  {
    title: "Exceptional Durability",
    body: "Fiberglass does not warp, swell, rot, dent, or rust. What you install on day one looks and performs the same decades later.",
    image: "/home/feature-1.png",
    alt: "Altitude fiberglass entry door installed on a home exterior",
  },
  {
    title: "Superior Energy Efficiency",
    body: "With 500× lower thermal conductivity than aluminum, Altitude doors keep interiors comfortable and energy bills low year-round.",
    image: "/home/feature-2.png",
    alt: "Altitude door system built for all-weather performance",
  },
  {
    title: "Precision Engineering",
    body: "Every component—frame, slab, trim, and hardware—is finished with TruCoat for a flawless color match across the entire assembly.",
    image: "/home/feature-3.png",
    alt: "Precision-built Altitude fiberglass door components",
  },
] as const;
