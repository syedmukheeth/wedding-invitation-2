import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Amiri, EB_Garamond, Gulzar, Hanken_Grotesk, Newsreader } from "next/font/google";
import "./globals.css";

const garamond = EB_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-ebg", display: "swap" });
const amiri = Amiri({ subsets: ["arabic"], weight: "400", variable: "--font-amiri", display: "swap" });
const gulzar = Gulzar({ subsets: ["arabic"], weight: "400", variable: "--font-gulzar", display: "swap" });

// The studio band (same on every design and the showcase).
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Private invitation: keep it out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0b1d17",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${garamond.variable} ${amiri.variable} ${gulzar.variable} ${newsreader.variable} ${hanken.variable} scroll-locked`}>
      <body>
        {children}
      </body>
    </html>
  );
}
