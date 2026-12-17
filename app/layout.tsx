import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./site.css";
import { SITE_URL } from "@/lib/constants";
import { ToastProvider } from "@/components/ui/Toast";
import StructuredData from "@/components/StructuredData";
import Analytics from "@/components/Analytics";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  title: {
    default: "VignyX Labs: Pharmacy Billing & Medical Store Software, Pharma ERP",
    template: "%s | VignyX Labs",
  },
  description:
    "VignyX Labs is pharmacy billing software and a pharma ERP for India: GST billing, medical store inventory by batch and expiry, AI supplier bill reader, purchasing, distributor payments and GST for pharmacies, chains, hospitals, godowns, distributors, C&F agents and pharma companies.",
  keywords:
    "pharmacy software, pharmacy billing software, medical store software, AI invoice reader pharmacy, pharmacy inventory management, pharmacy chain software, pharma distributor software, C&F agent software, hospital pharmacy software, GST billing pharmacy, Marg alternative",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "VignyX Labs: Pharmacy Billing & Medical Store Software, Pharma ERP",
    description:
      "Billing, stock, AI bill reading, purchasing, payments and GST — one connected cloud for Indian pharmacies, chains, hospitals and the pharma supply chain.",
    url: SITE_URL,
    siteName: "VignyX Labs",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "VignyX Labs pharmacy and pharma cloud",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VignyX Labs: Pharmacy Billing & Medical Store Software, Pharma ERP",
    description:
      "Billing, stock, AI bill reading, purchasing, payments and GST — one connected cloud for pharmacies and the pharma supply chain.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  // Google Search Console ownership for https://www.vignyx.com/ — keep this, or the site is unverified.
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "_b3zhDdEaW-6kkpB2hN7s_QekdLzisV-6V1imdtd9ho",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className={plusJakartaSans.className}>
        <StructuredData />
        <ToastProvider>
          {children}
        </ToastProvider>
        <Analytics />
      </body>
    </html>
  );
}
