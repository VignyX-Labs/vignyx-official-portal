import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import Reveal from "@/components/site/Reveal";
import { SEO_PAGES, SEO_PAGE_MAP } from "@/lib/data/seoPages";
import { guidesFor } from "@/lib/data/guides";
import { SITE_URL, CONTACT_EMAIL, whatsAppLink } from "@/lib/constants";

export const dynamicParams = false;

export function generateStaticParams() {
  return SEO_PAGES.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = SEO_PAGE_MAP[params.slug];
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: `${page.title} | VignyX Labs`,
      description: page.description,
      url: `${SITE_URL}/${page.slug}`,
      type: "website",
      siteName: "VignyX Labs",
      locale: "en_IN",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: page.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | VignyX Labs`,
      description: page.description,
      images: ["/og-image.png"],
    },
  };
}

export default function SeoLandingPage({ params }: { params: { slug: string } }) {
  const page = SEO_PAGE_MAP[params.slug];
  if (!page) notFound();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map(([q, a]) => ({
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
        { "@type": "ListItem", position: 2, name: page.label, item: `${SITE_URL}/${page.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.title,
      description: page.description,
      url: `${SITE_URL}/${page.slug}`,
      about: { "@type": "SoftwareApplication", name: "VignyX", applicationCategory: "BusinessApplication", operatingSystem: "Android, Web" },
      publisher: { "@type": "Organization", name: "VignyX Labs", url: SITE_URL },
    },
  ];

  const related = page.related.map((s) => SEO_PAGE_MAP[s]).filter(Boolean);
  const guides = guidesFor(page.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main>
        <section className="lp-hero">
          <div className="wrap">
            <nav className="crumbs pagein" aria-label="Breadcrumb">
              <a href="/">Home</a> <span aria-hidden="true">/</span> <span>{page.label}</span>
            </nav>
            <span className="tag pagein"><i />{page.tag}</span>
            <h1 className="pagein d1">{page.h1}</h1>
            {page.intro.map((p, i) => (
              <p key={i} className="lead pagein d2">{p}</p>
            ))}
            <div className="lp-cta pagein d2">
              <a className="btn p" href="/contact">Book a free demo</a>
              <a className="btn s" href={whatsAppLink(`Hi, I want to know more about VignyX (${page.label})`)}>Ask on WhatsApp</a>
            </div>
            <p className="fine pagein d2" style={{ textAlign: "left", marginTop: 14 }}>
              First month free · No card needed · Setup and data migration by our team
            </p>
            <div className="who pagein d2">
              {page.forWho.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-band">
          <div className="wrap">
            <div className="sec-hd rv">
              <span className="tag"><i />What you get</span>
              <h2>Built around how your business really runs.</h2>
            </div>
            <div className="lp-feats">
              {page.features.map(([t, d], i) => (
                <div key={t} className="lp-f rv" style={{ ["--k" as string]: i % 4 }}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-band lp-dark">
          <div className="wrap">
            <div className="sec-hd rv">
              <span className="tag"><i />Getting started</span>
              <h2>Live in days, not months.</h2>
            </div>
            <ol className="lp-steps">
              {page.steps.map(([t, d], i) => (
                <li key={t} className="rv" style={{ ["--k" as string]: i }}>
                  <span className="sn">{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="lp-band">
          <div className="wrap">
            <div className="lp-why rv">
              <div>
                <span className="tag"><i />Why VignyX Labs</span>
                <h2>Other software records what happened. VignyX runs the business with you.</h2>
              </div>
              <ul>
                <li>AI reads supplier bills and checks them against your orders</li>
                <li>Maker-checker approval on every stock change</li>
                <li>Claims and credits tracked to the credit note</li>
                <li>Stock-out, expiry and dead-stock forecasts</li>
                <li>WhatsApp for bills, orders, alerts and the daily report</li>
                <li>Pharmacies, distributors, C&amp;F agents and pharma companies on one platform</li>
                <li>A modern Android app and a keyboard-first web app</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="lp-band" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-hd rv">
              <span className="tag"><i />FAQ</span>
              <h2>Common questions</h2>
            </div>
            <div className="lp-faq">
              {page.faq.map(([q, a]) => (
                <details key={q} className="rv">
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-band" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="lp-final rv">
              <h2>Get a plan and price for your business.</h2>
              <p>
                Pricing depends on your business type, locations and users. Tell us about your business and we&apos;ll
                send a plan that fits, usually the same day. Questions? Write to {CONTACT_EMAIL}.
              </p>
              <div className="lp-cta" style={{ justifyContent: "center" }}>
                <a className="btn s" href="/contact">Get a quote</a>
                <a className="btn p" href="/#contact">Start your free month</a>
              </div>
            </div>
            <div className="lp-related rv">
              <h2>Explore more</h2>
              <div>
                {related.map((r) => (
                  <a key={r.slug} href={`/${r.slug}`}>
                    <b>{r.label}</b>
                    <span>{r.h1}</span>
                  </a>
                ))}
              </div>
            </div>
            {guides.length > 0 && (
              <div className="lp-related rv">
                <h2>Guides</h2>
                <div>
                  {guides.map((g) => (
                    <a key={g.slug} href={`/guides/${g.slug}`}>
                      <b>{g.h1}</b>
                      <span>{g.readMins} min read</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
      <Reveal />
    </>
  );
}
