import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/site/PageShell";
import { GUIDES, GUIDE_MAP } from "@/lib/data/guides";
import { SEO_PAGE_MAP } from "@/lib/data/seoPages";
import { SITE_URL } from "@/lib/constants";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = GUIDE_MAP[params.slug];
  if (!g) return {};
  const url = `${SITE_URL}/guides/${g.slug}`;
  return {
    title: g.title,
    description: g.description,
    keywords: g.keywords,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: {
      title: `${g.title} | VignyX Labs`,
      description: g.description,
      url,
      type: "article",
      publishedTime: g.published,
      modifiedTime: g.updated,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: g.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${g.title} | VignyX Labs`,
      description: g.description,
      images: ["/og-image.png"],
    },
  };
}

const fmt = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default function GuidePage({ params }: { params: { slug: string } }) {
  const g = GUIDE_MAP[params.slug];
  if (!g) notFound();
  const url = `${SITE_URL}/guides/${g.slug}`;
  const pages = g.related.map((s) => SEO_PAGE_MAP[s]).filter(Boolean);
  const more = GUIDES.filter((x) => x.slug !== g.slug).slice(0, 4);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.h1,
      description: g.description,
      url,
      mainEntityOfPage: url,
      datePublished: g.published,
      dateModified: g.updated,
      image: `${SITE_URL}/og-image.png`,
      inLanguage: "en-IN",
      author: { "@type": "Organization", name: "VignyX Labs", url: SITE_URL },
      publisher: {
        "@type": "Organization",
        name: "VignyX Labs",
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png` },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "VignyX Labs", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
        { "@type": "ListItem", position: 3, name: g.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageShell
        tag="Guide"
        title={g.h1}
        lead={g.lead}
        meta={`Updated ${fmt(g.updated)} · ${g.readMins} min read`}
      >
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/guides">Guides</a>
        </nav>
        <article className="doc">
          {g.sections.map((s, i) => (
            <section key={s.h2}>
              <h2><span className="n">{i + 1}</span>{s.h2}</h2>
              {s.paras?.map((p) => <p key={p}>{p}</p>)}
              {s.list && (
                <ul>
                  {s.list.map((li) => <li key={li}>{li}</li>)}
                </ul>
              )}
              {s.after?.map((p) => <p key={p}>{p}</p>)}
            </section>
          ))}
          <section>
            <h2><span className="n">?</span>Common questions</h2>
            {g.faq.map(([q, a]) => (
              <div key={q} style={{ marginTop: 14 }}>
                <h3 style={{ fontSize: 17, color: "var(--ink)" }}>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </section>
        </article>
        <div className="lp-cta">
          <a className="btn p" href="/contact">Book a free demo</a>
          <a className="btn s" href="/#contact">Start your free month</a>
        </div>
        <div className="lp-related">
          <h2>VignyX software for this</h2>
          <div>
            {pages.map((p) => (
              <a key={p.slug} href={`/${p.slug}`}>
                <b>{p.label}</b>
                <span>{p.h1}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="lp-related">
          <h2>More guides</h2>
          <div>
            {more.map((m) => (
              <a key={m.slug} href={`/guides/${m.slug}`}>
                <b>{m.h1}</b>
                <span>{m.readMins} min read</span>
              </a>
            ))}
          </div>
        </div>
      </PageShell>
    </>
  );
}
