import { SITE_URL, CONTACT_EMAIL, INSTAGRAM_URL, COMPANY_NAME } from "@/lib/constants";

export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "VignyX Labs",
    alternateName: "VignyX",
    legalName: COMPANY_NAME,
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tirupati",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
    logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
    email: CONTACT_EMAIL,
    sameAs: [INSTAGRAM_URL],
    contactPoint: {
      "@type": "ContactPoint",
      email: CONTACT_EMAIL,
      contactType: "customer support",
      telephone: "+91-9515585898",
      areaServed: "IN",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "VignyX Labs",
    alternateName: ["VignyX", "vignyx.com"],
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: { "@type": "Organization", name: "VignyX Labs", url: SITE_URL },
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "VignyX",
    publisher: { "@type": "Organization", name: COMPANY_NAME },
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Android",
    description:
      "AI-powered cloud platform for Indian pharmacies, pharmacy chains, hospitals, godowns, distributors, C&F agents and pharma companies — billing, stock, AI bill reading, purchasing, payments and GST.",
    areaServed: "IN",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
