import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
  axes: ["wdth"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anasfer.ma"),
  title: "ANAS FER · Premium Metallic Structures · Casablanca",
  description:
    "Twenty years of engineering steel in Casablanca. Metallic structures, industrial buildings, roofing, staircases, gates, pergolas and custom fabrication, executed with precision.",
  keywords: [
    "metallic structures",
    "steel fabrication",
    "charpente metallique",
    "Casablanca",
    "industrial buildings",
    "staircases",
    "gates",
    "pergolas",
  ],
  openGraph: {
    title: "ANAS FER · Premium Metallic Structures",
    description:
      "Twenty years of engineering steel in Casablanca. Structures, roofing, staircases, gates and custom fabrication.",
    url: "https://anasfer.ma",
    siteName: "ANAS FER",
    locale: "en_US",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: "ANAS FER",
  description:
    "Premium metallic structures, industrial steel buildings, roofing, staircases, gates, pergolas and custom metal fabrication.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Casablanca",
    addressCountry: "MA",
  },
  areaServed: "Morocco",
  knowsAbout: [
    "Metallic structures",
    "Industrial steel buildings",
    "Metallic roofing",
    "Custom metal fabrication",
    "Staircases",
    "Gates and railings",
    "Pergolas",
    "Industrial welding",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${archivo.variable} ${plexMono.variable} grain font-[family-name:var(--font-display)]`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
