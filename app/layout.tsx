import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import {
  AnalyticsNoscript,
  AnalyticsPageViews,
  AnalyticsScripts,
} from "@/components/analytics/Analytics";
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
    default:
      "Fiberglass Entry Doors & Complete Door Systems | Altitude Doors",
    template: "%s | Altitude Doors",
  },
  description:
    "Premium fiberglass entry doors with complete door systems—fiberglass frames, slabs, TruCoat finishes, glass, and hardware. Built in Pueblo, Colorado for homeowners, builders, and dealers.",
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
    title:
      "Fiberglass Entry Doors & Complete Door Systems | Altitude Doors",
    description:
      "Premium fiberglass entry doors with complete door systems—fiberglass frames, slabs, TruCoat finishes, glass, and hardware. Built in Pueblo, Colorado.",
    images: [
      {
        url: "/home/hero-entry.jpg",
        width: 1024,
        height: 764,
        alt: "Black Altitude fiberglass entry door on a wood-and-stone Colorado home",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fiberglass Entry Doors & Complete Door Systems | Altitude Doors",
    description:
      "Premium fiberglass entry doors with complete door systems, manufactured in Pueblo, Colorado.",
    images: ["/home/hero-entry.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180" }],
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness", "Manufacturer"],
  name: site.name,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}/brand/logo-light.png`,
  description:
    "Manufacturer of complete fiberglass entry door systems—frame, slab, trim, TruCoat finish, hardware, and glass.",
  logo: `${site.url}/brand/logo-light.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: site.location.country,
  },
  areaServed: "United States",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "16:00",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <AnalyticsScripts />
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <AnalyticsNoscript />
        <AnalyticsPageViews />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:inline-flex focus:h-auto focus:w-auto focus:overflow-visible focus:bg-sky focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:tracking-widest focus:text-slate-deep focus:uppercase focus:whitespace-nowrap"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileCtaBar />
      </body>
    </html>
  );
}
