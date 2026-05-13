import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title:
    "Sewa Crane Sidoarjo Surabaya Murah - Harian & Bulanan | Giyanto Crane",
  description:
    "Jasa sewa truk crane 3 ton lincah di Sidoarjo, Surabaya, Gresik. Spesialis pasang tiang listrik, FO, reklame, & pindah mesin. Hubungi Pak Giyanto - Langsung Pemilik!",
  keywords: [
    "sewa crane sidoarjo",
    "sewa crane surabaya",
    "rental crane gresik",
    "sewa crane harian",
    "sewa crane bulanan",
    "jasa pasang tiang listrik sidoarjo",
    "sewa truk crane 3 ton",
    "sewa crane prambon krian",
  ],
  authors: [{ name: "Giyanto Crane" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  alternates: {
    canonical: "https://giyantocrane.vercel.app", // Sesuaikan jika sudah ada domain .com
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Giyanto Crane Sidoarjo",
    image: "https://giyantocrane.vercel.app/logo-gc-removebg.webp",
    "@id": "https://giyantocrane.vercel.app",
    url: "https://giyantocrane.vercel.app",
    telephone: "+6285330645900",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bendotretek, Kec. Prambon",
      addressLocality: "Sidoarjo",
      addressRegion: "Jawa Timur",
      postalCode: "61264",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -7.4589,
      longitude: 112.6078,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: [
      { "@type": "City", name: "Sidoarjo" },
      { "@type": "City", name: "Surabaya" },
      { "@type": "City", name: "Gresik" },
      { "@type": "City", name: "Mojokerto" },
    ],
    description:
      "Layanan sewa truk crane 3 ton harian dan bulanan untuk proyek infrastruktur dan industri.",
  };

  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} antialiased text-slate-900`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
