import type { Metadata } from "next";
import PageShell from "@/components/site/PageShell";
import { COMPANY_NAME, COMPANY_LOCATION } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "VignyX Terms of Service — the rules governing use of our platform.",
  alternates: {
    canonical: "/terms-of-service",
  },
};

export default function TermsOfService() {
  return (
    <PageShell tag="Legal" title="Terms of Service" lead="The terms for using VignyX pharmacy and pharma supply chain software." meta="Last updated: December 2026">
      <div className="doc">
            <section>
              <h2><span className="n">1</span>Acceptance of Terms</h2>
              <p>
                VignyX (&quot;Service&quot;) is operated by {COMPANY_NAME} (&quot;we&quot;, &quot;us&quot;). By accessing or using the Service, you agree to be bound by these Terms of Service.
                If you do not agree, please do not use our Service. These terms apply to all users, including
                pharmacies, pharmacy chains, hospital pharmacies, godowns, distributors, C&amp;F agents and pharma companies.
              </p>
            </section>

            <section>
              <h2><span className="n">2</span>Description of Service</h2>
              <p>
                VignyX provides an AI-powered pharmacy and pharma cloud platform for Indian healthcare businesses,
                including features for billing, AI bill reading, purchasing, stock tracking, expiry management, billing, WhatsApp alerts, and analytics.
              </p>
            </section>

            <section>
              <h2><span className="n">3</span>Account Responsibilities</h2>
              <ul>
                <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
                <li>You must provide accurate and complete information when registering.</li>
                <li>You are responsible for all activities that occur under your account.</li>
                <li>Notify us immediately of any unauthorized use of your account.</li>
              </ul>
            </section>

            <section>
              <h2><span className="n">4</span>Subscription and Billing</h2>
              <p>
                VignyX operates on a subscription basis. Fees are billed monthly or annually as per the
                selected plan. The first month is free for new customers. All prices exclude applicable GST. Subscriptions auto-renew
                unless cancelled before the renewal date.
              </p>
            </section>

            <section>
              <h2><span className="n">5</span>Prohibited Uses</h2>
              <p>You may not use VignyX to:</p>
              <ul>
                <li>Store or process data for purposes other than legitimate healthcare inventory management</li>
                <li>Violate any applicable Indian laws or regulations</li>
                <li>Attempt to gain unauthorized access to any part of the Service</li>
                <li>Resell or sublicense the Service without written permission</li>
              </ul>
            </section>

            <section>
              <h2><span className="n">6</span>Limitation of Liability</h2>
              <p>
                VignyX is provided &quot;as is.&quot; While we strive for accuracy in our inventory alerts and
                recommendations, we are not liable for business decisions made based on our platform&apos;s data.
                Our maximum liability is limited to fees paid in the last 3 months.
              </p>
            </section>

            <section>
              <h2><span className="n">7</span>Governing Law</h2>
              <p>
                These Terms are governed by the laws of India. Any disputes will be subject to the exclusive
                jurisdiction of courts in Tirupati, Andhra Pradesh.
              </p>
            </section>

            <section>
              <h2><span className="n">8</span>Contact</h2>
              <p>
                For questions about these Terms:<br />
                <strong>{COMPANY_NAME}</strong><br />
                {COMPANY_LOCATION}<br />
                <a href="mailto:vignyx.labs@gmail.com">vignyx.labs@gmail.com</a>
              </p>
            </section>
      </div>
    </PageShell>
  );
}
