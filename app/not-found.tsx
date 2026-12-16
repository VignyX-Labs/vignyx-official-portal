import type { Metadata } from "next";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="nf">
        <div className="pagein" style={{ display: "grid", gap: 16, justifyItems: "center" }}>
          <div className="big">404</div>
          <h1 style={{ fontSize: "clamp(28px,5vw,40px)" }}>This page is out of stock</h1>
          <p className="lead" style={{ marginTop: 0 }}>
            The page you&apos;re looking for doesn&apos;t exist. Head back home to see what VignyX Labs can do for your business.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
            <a className="btn p" href="/">Back to home</a>
            <a className="btn s" href="/contact">Contact us</a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
