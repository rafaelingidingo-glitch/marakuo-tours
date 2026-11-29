import type { Metadata, Viewport } from "next";
import { Playfair_Display, Jost, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AosInit } from "@/components/aos-init";
import { siteConfig } from "@/lib/site-config";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://marakuotours.com"),
  title: "Marakuo Tours & Safaris | Tanzania Safari, Kilimanjaro & Zanzibar",
  description:
    "Marakuo Tours & Safaris is a Tanzania-based tour operator offering Mount Kilimanjaro climbing, wildlife safaris, Zanzibar tours, culture excursions and day trips.",
  keywords: [
    "Tanzania safaris",
    "Mount Kilimanjaro climbing",
    "Serengeti",
    "Ngorongoro",
    "Zanzibar tours",
    "Marakuo Tours & Safaris",
    "Tarangire",
    "Tanzania tour operator",
  ],
  authors: [{ name: siteConfig.name }],
  icons: {
    icon: "/marakuo-logo.jpg",
  },
  openGraph: {
    title: "Marakuo Tours & Safaris | Discover Tanzania. Experience the Wild.",
    description:
      "Mount Kilimanjaro climbing, wildlife safaris, Zanzibar tours, culture & day trips — crafted in Tanzania by Marakuo Tours & Safaris.",
    siteName: siteConfig.name,
    type: "website",
    images: [{ url: "/images/giraffe-2.jpg", width: 2000, height: 1125, alt: "Giraffes beneath an acacia tree at sunset in Tanzania" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marakuo Tours & Safaris | Tanzania Tours & Safaris",
    description:
      "Mount Kilimanjaro climbing, wildlife safaris, Zanzibar tours, culture & day trips.",
  },
};

export const viewport: Viewport = {
  themeColor: "#08752E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${jost.variable} ${geistMono.variable} antialiased bg-background text-foreground font-sans`}
      >
        {children}
        <Toaster />
        <AosInit />
      </body>
    </html>
  );
}
