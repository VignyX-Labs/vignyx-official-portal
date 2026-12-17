import { COMPANY_NAME, CONTACT_EMAIL, INSTAGRAM_URL, INSTAGRAM_HANDLE } from "@/lib/constants";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div className="ab">
            <a className="logo" href="/" style={{ color: "#fff" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-mark.png" alt="" />
              VignyX<span className="lb">Labs</span>
            </a>
            <p style={{ marginTop: 14, fontSize: 15, maxWidth: "36ch" }}>
              Pharmacy and pharma supply chain cloud for India. Billing, stock, AI bill reading, purchasing, payments and GST.
            </p>
          </div>
          <div>
            <h4>Product</h4>
            <ul>
              <li><a href="/#solutions">Solutions</a></li>
              <li><a href="/#bill">AI Bill Reader</a></li>
              <li><a href="/#flow">Chains &amp; godowns</a></li>
              <li><a href="/#cnf">C&amp;F &amp; pharma</a></li>
              <li><a href="/#pricing">Plans</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="/contact">Book a demo</a></li>
              <li><a href="/guides">Guides</a></li>
              <li><a href="/#faq">FAQ</a></li>
              <li><a href="/privacy-policy">Privacy Policy</a></li>
              <li><a href="/terms-of-service">Terms of Service</a></li>
              <li><a href="/refund-policy">Refund Policy</a></li>
              <li><a href="/delete-account">Delete account</a></li>
            </ul>
          </div>
          <div className="sw">
            <h4>Software for</h4>
            <ul>
              <li><a href="/pharmacy-billing-software">Pharmacy billing software</a></li>
              <li><a href="/medical-store-software">Medical store software</a></li>
              <li><a href="/pharmacy-chain-software">Pharmacy chain software</a></li>
              <li><a href="/hospital-pharmacy-software">Hospital pharmacy software</a></li>
              <li><a href="/pharma-distributor-software">Pharma distribution software</a></li>
              <li><a href="/cnf-agent-software">C&amp;F agent software</a></li>
              <li><a href="/pharma-company-software">Pharma company software</a></li>
              <li><a href="/godown-inventory-software">Godown inventory software</a></li>
              <li><a href="/pharmacy-inventory-management-software">Pharmacy inventory software</a></li>
              <li><a href="/pharmacy-purchase-bill-scanner">Purchase bill scanner</a></li>
              <li><a href="/pharma-expiry-claim-software">Expiry &amp; claim software</a></li>
              <li><a href="/medicine-order-app-for-retailers">Medicine order app</a></li>
            </ul>
          </div>
          <div>
            <h4>Help</h4>
            <ul>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li><a href="https://wa.me/919515585898">WhatsApp +91 95155 85898</a></li>
              <li><a href={INSTAGRAM_URL}>Instagram {INSTAGRAM_HANDLE}</a></li>
              <li>Tirupati, Andhra Pradesh</li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© {year} {COMPANY_NAME}. All rights reserved.</span>
          <span>Made in India for Indian healthcare</span>
        </div>
      </div>
    </footer>
  );
}
