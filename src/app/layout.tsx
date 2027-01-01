import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { LocalBusinessJsonLd } from "@/components/seo/json-ld";
import { ogImagePath, seoPages } from "@/lib/seo-pages";
import { siteConfig } from "@/lib/site";
import "./globals.css";
import "@/styles/theme.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const home = seoPages["/"]!;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: { default: home.title, template: `%s | ${siteConfig.name}` },
  description: home.description,
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  category: "Construction",
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "48x48" },
      { url: "/brand/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: home.title,
    description: home.description,
    url: siteConfig.url,
    siteName: siteConfig.legalName,
    locale: "en_KE",
    type: "website",
    images: [{ url: ogImagePath("/"), width: 1200, height: 630, alt: siteConfig.legalName }],
  },
  twitter: {
    card: "summary_large_image",
    title: home.title,
    description: home.description,
    images: [ogImagePath("/")],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#08090B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-KE" className={`${inter.variable} ${manrope.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="/lib/bootstrap/bootstrap.min.css"
        />
        <link
          rel="stylesheet"
          href="/lib/fontawesome/css/all.min.css"
        />
        <link rel="stylesheet" href="/lib/flaticon/font/flaticon.css" />
        <link rel="stylesheet" href="/css/style.css" />
      </head>
      <body className={inter.className}>
        <LocalBusinessJsonLd />
        {children}
      </body>
    </html>
  );
}
