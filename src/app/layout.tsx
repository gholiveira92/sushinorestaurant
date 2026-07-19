import type { Metadata } from "next";
import { Spectral, Work_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site-data";

const displayFont = Spectral({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const bodyFont = Work_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const siteUrl = "https://sushinorestaurant.com.br";
const title = "Sushino Restaurant | Rodízio Japonês em Santo Anastácio - SP";
const description =
  "Rodízio japonês completo em Santo Anastácio, SP. Pratos feitos na hora, bebida e sobremesa inclusas. Terça a domingo, das 18h às 23h. Reserve pelo WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Sushino Restaurant",
  },
  description,
  keywords: [
    "rodízio japonês Santo Anastácio",
    "sushi Santo Anastácio",
    "restaurante japonês Santo Anastácio SP",
    "rodízio de sushi",
    "comida japonesa Santo Anastácio",
    "Sushino Restaurant",
  ],
  authors: [{ name: "Sushino Restaurant" }],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Sushino Restaurant",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Sushino Restaurant" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  verification: {
    google: "waeInN0RMtGlnLNiyvp-NS-JtnXBWAhGHC_rGUUAHxA",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Sushino Restaurant",
  image: `${siteUrl}/og-image.jpg`,
  url: siteUrl,
  telephone: "+55-18-3263-6019",
  servesCuisine: ["Japanese", "Sushi"],
  priceRange: "R$25 - R$190",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. José Bonifácio, 660",
    addressLocality: "Santo Anastácio",
    addressRegion: "SP",
    postalCode: "19360-000",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "18:00",
      closes: "23:00",
    },
  ],
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.lat,
    longitude: site.geo.lng,
  },
  menu: site.menuUrl,
  sameAs: [site.instagram, site.menuUrl],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.6",
    reviewCount: "16",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${displayFont.variable} ${bodyFont.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
