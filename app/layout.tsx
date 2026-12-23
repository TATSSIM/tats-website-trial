import type { Metadata, Viewport } from "next";
import { Archivo, B612 } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import EdgeLight from "@/components/EdgeLight";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, organizationSchema, localBusinessSchema } from "@/lib/seo";
import "./globals.css";

/* Archivo for headings; B612 for reading, the typeface Airbus commissioned for cockpit screens. */
const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });
const body = B612({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Aviator Training School | Beyond Pilots. Shaping Aviators. | Trivandrum",
    template: "%s | The Aviator Training School",
  },
  description:
    "Evidence-first aviation training in Trivandrum, Kerala. Verified DGCA results every attempt. EASA CPL pathway via Goldwings Flight Academy, Poland. Founded Nov 2023.",
  keywords: [
    "aviation training Kerala",
    "pilot training Trivandrum",
    "CPL training India",
    "DGCA ground classes Kerala",
    "commercial pilot course India",
    "flight school Kerala",
    "EASA CPL India",
    "pilot training institute near TRV airport",
    "aviation academy Thiruvananthapuram",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "The Aviator Training School",
    title: "The Aviator Training School | Beyond Pilots. Shaping Aviators.",
    description:
      "Evidence-first aviation training. Verified DGCA results every attempt. EASA CPL via Poland. Trivandrum, Kerala.",
    locale: "en_IN",
    images: [
      {
        url: "/images/og-logo.jpg",
        width: 1200,
        height: 630,
        alt: "The Aviator Training School logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Aviator Training School | Beyond Pilots. Shaping Aviators.",
    description:
      "Evidence-first aviation training. Verified DGCA results every attempt. EASA CPL via Poland. Trivandrum, Kerala.",
    images: ["/images/og-logo.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0d10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="antialiased">
        <JsonLd data={[organizationSchema(), localBusinessSchema()]} />
        <SmoothScroll />
        {children}
        <EdgeLight />
      </body>
    </html>
  );
}
