import { site } from "@/content/site";

export const contactTopics = [
  "Request a Quote",
  "Become a Dealer",
  "General Inquiry",
  "Technical Support",
  "Other",
] as const;

export type ContactTopic = (typeof contactTopics)[number];

export const contactPage = {
  slug: "contact",
  title: "Let’s Start Your Project",
  description:
    "Contact Altitude Doors in Pueblo, Colorado. We respond to all enquiries within 24 business hours.",
  eyebrow: "Contact",
  intro:
    "Whether you are specifying a door for a new build, upgrading a home, or looking to partner as a dealer — we would love to hear from you. We respond to all enquiries within 24 business hours.",
  detailsTitle: "Get in touch directly",
  detailsNote: "We respond to all enquiries within 24 business hours.",
  formTitle: "Contact Us",
  details: [
    { label: "Phone", value: site.phone, href: site.phoneHref },
    { label: "Email", value: site.email, href: site.emailHref },
    {
      label: "Location",
      value: `${site.location.city}, ${site.location.region === "CO" ? "Colorado" : site.location.region}`,
    },
    { label: "Hours", value: site.hours },
  ],
} as const;
