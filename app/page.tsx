import type { Metadata } from "next";
import Script from "next/script";
import "./home.css";
import { HOME_MARKUP } from "@/lib/homeMarkup";
import { HOME_FAQ } from "@/lib/data/homeFaq";

export const metadata: Metadata = {
  title: {
    absolute: "VignyX Labs: Pharmacy Billing & Medical Store Software, Pharma ERP",
  },
  description:
    "VignyX Labs makes pharmacy software and pharma ERP for India: GST pharmacy billing, medical store software, pharmacy management with batch and expiry stock, an AI purchase bill scanner, distributor payments and GSTR-1. For medical stores, pharmacy chains, hospitals, godowns, distributors, C&F agents and pharma companies.",
  keywords: [
    "pharmacy billing software",
    "medical store software",
    "pharmacy management software",
    "medical software",
    "pharma software",
    "chemist software",
    "medical ERP",
    "pharma distribution software",
    "CFA software",
    "medical store software",
    "pharmacy software India",
    "pharma ERP",
    "pharmacy inventory management",
    "GST billing software for pharmacy",
    "medical shop billing app",
    "pharmacy chain software",
    "hospital pharmacy software",
    "pharma distributor software",
    "C&F agent software",
    "stockist software",
    "godown inventory software",
    "AI invoice reader",
    "expiry management",
    "Marg alternative",
  ],
  alternates: { canonical: "/" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQ.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Content stays visible if scripts never run */}
      <noscript>
        <style>{`[data-a]{opacity:1!important;transform:none!important}.story,.hz{height:auto}.pin{position:relative;height:auto}`}</style>
      </noscript>
      <div dangerouslySetInnerHTML={{ __html: HOME_MARKUP }} />
      <Script src="/home.js" strategy="afterInteractive" />
    </>
  );
}
