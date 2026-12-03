import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { MobileCtaBar } from "@/components/site/MobileCtaBar";
import { site } from "@/content/site";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Altitude Doors | Fiberglass Door Systems in Pueblo, Colorado",
    template: "%s | Altitude Doors",
  },
  description:
    "Altitude Doors manufactures premium fiberglass entry door systems in Pueblo, Colorado—complete fiberglass frames, slabs, TruCoat finishes, hardware, and glass with nationwide shipping.",
  keywords: [
    "fiberglass entry doors",
    "fiberglass door system",
    "Pueblo Colorado doors",
    "TruCoat",
    "Altitude Doors",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Altitude Doors | Fiberglass Door Systems in Pueblo, Colorado",
    description:
      "Premium fiberglass door systems engineered as one complete assembly. Built in Pueblo, Colorado. Lifetime warranty on frames.",
    images: [
      {
        url: "/home/hero-house.jpg",
        width: 1920,
        height: 1279,
        alt: "Altitude fiberglass entry door on a Colorado home",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Altitude Doors | Fiberglass Door Systems",
    description:
      "Complete fiberglass door systems manufactured in Pueblo, Colorado.",
    images: ["/home/hero-house.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: site.name,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}/brand/logo-light.png`,
  description:
    "Manufacturer of complete fiberglass entry door systems—frame, slab, trim, TruCoat finish, hardware, and glass.",
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: site.location.country,
  },
  areaServed: "United States",
  openingHours: "Mo-Fr 09:00-16:00",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1 pb-20 md:pb-0">{children}</main>
        <Footer />
        <MobileCtaBar />
      </body>
    </html>
  );
}
