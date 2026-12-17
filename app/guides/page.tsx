import type { Metadata } from "next";
import PageShell from "@/components/site/PageShell";
import { GUIDES } from "@/lib/data/guides";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Pharmacy & Pharma Business Guides",
  description:
    "Practical guides for Indian medical stores, pharmacy chains, distributors and C&F agents: expiry management, claims, purchase entry, choosing and switching pharmacy software.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Pharmacy & Pharma Business Guides | VignyX Labs",
    description:
      "Practical guides for Indian medical stores, pharmacy chains, distributors and C&F agents.",
    url: `${SITE_URL}/guides`,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "VignyX Labs guides" }],
  },
};

export default function GuidesIndex() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Pharmacy & Pharma Business Guides",
    url: `${SITE_URL}/guides`,
    hasPart: GUIDES.map((g) => ({ "@type": "Article", headline: g.h1, url: `${SITE_URL}/guides/${g.slug}` })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageShell
        tag="Guides"
        title="Guides for pharmacy and pharma businesses"
        lead="Plain, practical answers for medical stores, chains, distributors and C&F agents in India."
      >
        <div className="lp-related" style={{ marginTop: 0 }}>
          <div>
            {GUIDES.map((g) => (
              <a key={g.slug} href={`/guides/${g.slug}`}>
                <b>{g.h1}</b>
                <span>{g.description}</span>
              </a>
            ))}
          </div>
        </div>
      </PageShell>
    </>
  );
}
