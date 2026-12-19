import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { allowIndexing, publicBaseUrl, site } from "@/config/site";
import { BrandTheme } from "@/components/theme/BrandTheme";

const inter = localFont({ src: "../fonts/inter.woff2", variable: "--font-inter", display: "swap", weight: "100 900" });
const fraunces = localFont({ src: "../fonts/fraunces.woff2", variable: "--font-fraunces", display: "swap", weight: "100 900" });

export const metadata: Metadata = {
  metadataBase: new URL(publicBaseUrl),
  title: { default: `${site.name} – Hulmursisolering & loftisolering med fast, fair pris`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", locale: "da_DK", siteName: site.name, url: site.url },
  twitter: { card: "summary_large_image" },
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  formatDetection: { telephone: true, email: true, address: false },
};

export const viewport: Viewport = { themeColor: site.colors.primaer || "#1f3d2f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="da" className={`${inter.variable} ${fraunces.variable}`}>
      <head>
        <BrandTheme />
      </head>
      <body>{children}</body>
    </html>
  );
}
