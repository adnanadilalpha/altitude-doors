import type { PageContent } from "./types";

export const handleSets = [
  "Allegro",
  "Roma",
  "Venice",
  "Viking",
  "Berlin",
] as const;

export const hardwarePage: PageContent = {
  slug: "hardware",
  title: "Hardware built to perform.",
  description:
    "Altitude doors ship with stainless steel hardware as standard. Upgrade to Ferco GU multipoint locking or Tedee PRO smart lock.",
  eyebrow: "Hardware",
  intro:
    "Every Altitude door ships with stainless steel hardware as standard. Upgrade to multipoint locking systems or smart lock technology for enhanced security and convenience.",
  related: [
    { label: "Entry doors", href: "/entry-doors" },
    { label: "Warranty", href: "/warranty" },
    { label: "For contractors", href: "/for-contractors" },
  ],
  sections: [
    {
      title: "Stainless steel Lift-Off hinges",
      body: "Our standard hinge is a durable stainless steel Lift-Off hinge designed for reliability and ease of use. The Lift-Off feature allows effortless removal and reinstallation of the door panel without tools.",
      image: {
        src: "/products/hardware/lift-off-hinge.jpg",
        alt: "Stainless steel Lift-Off hinge with internal mechanism cutaway",
      },
      blocks: [
        {
          type: "paragraph",
          text: "Upgrade available: heavy-duty adjustable Lift-Off hinges with 1/4″ vertical and 5/16″ horizontal adjustment. Tested to exceed ANSI/BHMA 156.1 Grade 3 standards — 350,000 cycles with three hinges supporting a 180 lb door panel.",
        },
      ],
    },
    {
      title: "Ferco GU multipoint lock",
      body: "All Altitude doors are prepped with a standard 5 1/2″ spaced double bore with a 2 3/8″ backset compatible with most North American handle and deadbolt options.",
      image: {
        src: "/products/hardware/latch.png",
        alt: "Ferco GU automatic latch multipoint lock detail",
      },
      blocks: [
        {
          type: "paragraph",
          text: "Upgrade to the Ferco GU multipoint or mortise lock system. As soon as the door is pulled shut, automatic latch bolts extend 20mm to prevent forced entry. Turning the key or handle engages the center deadbolt creating a three-point locking system.",
        },
      ],
    },
    {
      title: "Tedee PRO smart lock",
      body: "The Tedee PRO is a wireless smart lock compatible with the Ferco GU system. Control access from your smartphone, eliminate lost keys, and connect to your favorite smart home app. Compatible with Apple Home, Alexa, Google Home, Homey, and Samsung SmartThings.",
      image: {
        src: "/products/hardware/tedee.jpg",
        alt: "Tedee PRO smart lock for Altitude doors",
      },
    },
    {
      title: "Multipoint lock handle sets",
      body: "We offer multipoint lock handle sets designed to complement any architectural aesthetic. All handles are ordered project by project. Any combination of style and finish offered by GU Ferco may be ordered.",
      image: {
        src: "/products/hardware/allegro.png",
        alt: "Allegro multipoint lock handle set",
      },
      blocks: [
        {
          type: "list",
          items: [...handleSets],
        },
      ],
    },
  ],
};
