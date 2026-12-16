import type { Metadata } from "next";
import PageShell from "@/components/site/PageShell";
import { COMPANY_NAME, COMPANY_LOCATION } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "VignyX Privacy Policy — how we collect, use, and protect your data.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicy() {
  return (
    <PageShell tag="Legal" title="Privacy Policy" lead="How VignyX Labs collects, uses and protects your pharmacy and business data." meta="Last updated: December 2026">
      <div className="doc">
            <section>
                <h2><span className="n">1</span>Information We Collect</h2>
                <p>
                  VignyX is operated by {COMPANY_NAME}. We collect information you provide when you register for an account, including your name,
                  email address, WhatsApp number, and business information (business name, business type and location).
                </p>
                <p>
                  We also collect usage data such as inventory transactions, billing records, and system logs
                  to provide and improve our services.
                </p>
                <p>
                  When you scan a medicine label or document in the app, the photo you capture or select is
                  uploaded to our servers and processed to read product details for your inventory. These
                  photos are used only to provide this feature.
                </p>
              </section>

            <section>
                <h2><span className="n">2</span>How We Use Your Information</h2>
                <ul>
                  <li>To provide, maintain, and improve the VignyX platform</li>
                  <li>To send WhatsApp alerts for expiry, low stock, and daily digests (as configured by you)</li>
                  <li>To process billing and generate GST invoices</li>
                  <li>To communicate with you about product updates and support</li>
                  <li>To comply with applicable Indian laws and regulations</li>
                </ul>
              </section>

            <section>
                <h2><span className="n">3</span>Data Security</h2>
                <p>
                  We implement industry-standard security measures including encryption at rest and in transit,
                  secure authentication, and regular security audits. Your business data is stored on secure
                  servers in India.
                </p>
              </section>

            <section>
                <h2><span className="n">4</span>Data Sharing</h2>
                <p>
                  We do not sell, rent, or share your personal information with third parties for marketing purposes.
                  We may share data with service providers who assist us in operating our platform, subject to
                  strict confidentiality agreements.
                </p>
              </section>

            <section>
                <h2><span className="n">5</span>WhatsApp Communications</h2>
                <p>
                  By registering your WhatsApp number, you consent to receive automated alerts from VignyX
                  regarding your inventory. You can configure or disable these alerts from within the app at
                  any time.
                </p>
              </section>

            <section>
                <h2><span className="n">6</span>Your Rights</h2>
                <p>You have the right to access, correct, or delete your personal data. To exercise these rights,
                  contact us at <a href="mailto:vignyx.labs@gmail.com">vignyx.labs@gmail.com</a>.
                </p>
              </section>

            <section>
                <h2><span className="n">7</span>Contact</h2>
                <p>
                  For privacy-related concerns, please contact us at:<br />
                  <strong>{COMPANY_NAME}</strong><br />
                  {COMPANY_LOCATION}<br />
                  <a href="mailto:vignyx.labs@gmail.com">vignyx.labs@gmail.com</a>
                </p>
              </section>
      </div>
    </PageShell>
  );
}
