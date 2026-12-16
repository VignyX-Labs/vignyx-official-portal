import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: { absolute: "Contact VignyX Labs: Book a Pharmacy Software Demo" },
  description:
    "Book a free demo of VignyX pharmacy billing software and pharma ERP. Get pricing for your medical store, pharmacy chain, hospital, godown, distributor, C&F or pharma company. Help by email and WhatsApp.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
