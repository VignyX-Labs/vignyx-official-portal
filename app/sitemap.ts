import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { SEO_PAGES } from "@/lib/data/seoPages";
import { GUIDES } from "@/lib/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  // Bump this when page content changes; a fixed date is a more honest signal than the build time.
  const lastModified = new Date("2026-12-17");

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...SEO_PAGES.map((p) => ({
      url: `${SITE_URL}/${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${SITE_URL}/guides`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      lastModified: new Date(g.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms-of-service`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/refund-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/delete-account`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
