import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTABar from "@/components/StickyCTABar";
import LenisProvider from "@/components/LenisProvider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://patriotlawncarewi.com"),
  title: {
    default: "Patriot Lawn Care | Superior, WI Lawn & Yard Maintenance",
    template: "%s | Patriot Lawn Care",
  },
  description:
    "Superior, Wisconsin lawn care you can trust. Mowing, debris removal, small tree trimming, seasonal cleanups, and general yard work across Douglas County and the Twin Ports. Owner-operated by James. Call (715) 817-6026.",
  keywords: [
    "Superior WI lawn care",
    "Douglas County mowing",
    "Duluth area lawn service",
    "Superior Wisconsin yard cleanup",
    "debris removal Superior WI",
    "small tree trimming Superior",
    "fall leaf cleanup Douglas County",
    "spring yard cleanup Wisconsin",
    "Twin Ports lawn care",
    "Patriot Lawn Care",
    "James lawn care Superior",
  ],
  authors: [{ name: "Patriot Lawn Care" }],
  creator: "Patriot Lawn Care",
  publisher: "Patriot Lawn Care",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://patriotlawncarewi.com",
    siteName: "Patriot Lawn Care",
    title: "Patriot Lawn Care | Superior, WI",
    description:
      "Owner-operated lawn care serving Superior, WI and the Twin Ports. Mowing, debris removal, small tree trimming. Call James at (715) 817-6026.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Patriot Lawn Care | Superior, WI",
    description:
      "Owner-operated lawn care serving Superior, WI and the Twin Ports. Mowing, debris removal, small tree trimming.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LawnCareService",
  name: "Patriot Lawn Care",
  "@id": "https://patriotlawncarewi.com",
  url: "https://patriotlawncarewi.com",
  telephone: "+1-715-817-6026",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Superior",
    addressRegion: "WI",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 46.7208,
    longitude: -92.1041,
  },
  areaServed: [
    "Superior, WI",
    "Duluth, MN",
    "South Range, WI",
    "Hermantown, MN",
    "Proctor, MN",
    "Oliver, WI",
    "Poplar, WI",
    "Lake Nebagamon, WI",
    "Solon Springs, WI",
    "Douglas County, WI",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:00",
      closes: "19:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "18",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta name="theme-color" content="#0B1F3A" />
        <meta name="apple-mobile-web-app-title" content="Patriot Lawn Care" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <LenisProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <StickyCTABar />
        </LenisProvider>
      </body>
    </html>
  );
}
