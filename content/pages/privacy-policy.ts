import type { PageContent } from "./types";
import { site } from "@/content/site";

export const privacyPolicyPage: PageContent = {
  slug: "privacy-policy",
  title: "Privacy Policy",
  description:
    "Altitude Doors privacy policy explaining what information we collect through altitudedoors.com and how we use it.",
  eyebrow: "Legal",
  intro:
    "Last updated: June 23, 2026. Altitude Doors (“we,” “us,” or “our”) respects your privacy. This policy explains what information we collect through altitudedoors.com, how we use it, and the choices you have. If you don’t agree with this policy, please don’t use our website.",
  sections: [
    {
      title: "Information we collect",
      body: "Information you give us. When you request a quote, contact us, create a dealer account, or email or call us, we collect the information you choose to share — typically your name, email address, phone number, company name (if applicable), and details about your project or inquiry.",
      blocks: [
        {
          type: "paragraph",
          text: "Information collected automatically. Like most websites, we automatically collect some technical information when you visit, such as your IP address, browser type, device type, the pages you view, and how you arrived at our site. We collect this through cookies and similar technologies.",
        },
      ],
    },
    {
      title: "How we use your information",
      blocks: [
        {
          type: "list",
          items: [
            "Respond to your questions and provide quotes",
            "Process and fulfill orders",
            "Manage dealer accounts",
            "Operate, maintain, and improve our website",
            "Send you information you’ve requested or that relates to your order",
            "Comply with the law and protect our rights",
          ],
        },
      ],
    },
    {
      title: "Cookies and analytics",
      body: "We use Google Tag Manager and Google Analytics to understand how visitors use our site, measure marketing performance, and improve our services. These tools may use cookies and similar technologies to collect information such as your IP address, device details, and browsing activity (including form submissions and call-to-action clicks). You can learn how Google handles this data at policies.google.com/privacy, and you can opt out of Google Analytics using Google’s browser add-on at tools.google.com/dlpage/gaoptout. Most browsers let you block or delete cookies through their settings. Turning off cookies may affect how parts of our site work.",
    },
    {
      title: "How we share your information",
      body: "We do not sell your personal information. We share it only with service providers who help us run our business and website (such as hosting, analytics, and email providers), and only as needed for them to perform those services; when required by law, or to protect our rights, safety, or property; and in connection with a business transfer, such as a merger or sale of assets.",
    },
    {
      title: "Data security",
      body: "We use reasonable measures to protect your information. However, no method of transmitting data over the internet is completely secure, and we can’t guarantee absolute security.",
    },
    {
      title: "Data retention",
      body: "We keep your information only as long as needed for the purposes described in this policy, to comply with our legal obligations, or to resolve disputes.",
    },
    {
      title: "Your choices and rights",
      body: "You can opt out of marketing emails by clicking unsubscribe in any email or by contacting us, and request access to, correction of, or deletion of the personal information we hold about you. Depending on where you live (for example, California or Colorado), you may have additional rights under state privacy law.",
    },
    {
      title: "Children’s privacy",
      body: "Our website is intended for adults and is not directed to children under 13. We do not knowingly collect personal information from children under 13.",
    },
    {
      title: "Third-party links",
      body: "Our site may link to other websites we don’t control. We’re not responsible for their privacy practices, and we encourage you to review their policies.",
    },
    {
      title: "Changes to this policy",
      body: "We may update this policy from time to time. When we do, we’ll change the “Last updated” date above, and significant changes will be posted on this page.",
    },
    {
      title: "Contact us",
      blocks: [
        {
          type: "list",
          items: [
            "Altitude Doors",
            `Email: ${site.email}`,
            `Phone: ${site.phone}`,
          ],
        },
      ],
    },
  ],
};
