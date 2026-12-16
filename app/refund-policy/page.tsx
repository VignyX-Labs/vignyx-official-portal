import type { Metadata } from "next";
import PageShell from "@/components/site/PageShell";
import { COMPANY_NAME, COMPANY_LOCATION } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "VignyX Refund Policy — cancellation, refund, and free trial terms.",
  alternates: {
    canonical: "/refund-policy",
  },
};

export default function RefundPolicy() {
  return (
    <PageShell tag="Legal" title="Refund Policy" lead="How free trials, cancellations and refunds work for VignyX plans." meta="Last updated: December 2026">
      <div className="doc">
            <section>
              <h2><span className="n">1</span>Free Trial</h2>
              <p>
                New customers receive their first month of VignyX completely free. No credit card
                is required to start, and you owe nothing if you decide not to continue after the trial.
              </p>
            </section>

            <section>
              <h2><span className="n">2</span>Monthly Subscriptions</h2>
              <p>
                Monthly plans can be cancelled at any time from your account settings or by contacting us.
                Cancellation stops future billing but we do not provide partial-month refunds for time
                already used in the current billing cycle.
              </p>
            </section>

            <section>
              <h2><span className="n">3</span>Annual Subscriptions</h2>
              <p>
                If you cancel an annual plan within 14 days of purchase, we will refund the unused portion
                on a pro-rated basis. After 14 days, annual subscriptions are non-refundable, but you may
                cancel to stop auto-renewal at the end of your current term.
              </p>
            </section>

            <section>
              <h2><span className="n">4</span>Billing Errors</h2>
              <p>
                If you believe you were charged in error — for example, a duplicate charge or a charge
                after cancellation — contact us within 30 days and we will investigate and refund any
                confirmed error in full.
              </p>
            </section>

            <section>
              <h2><span className="n">5</span>How to Request a Refund</h2>
              <p>
                Email us or message us on WhatsApp with your shop name and registered phone number.
                We personally review every request and respond within 4 hours during business days.
              </p>
            </section>

            <section>
              <h2><span className="n">6</span>Contact</h2>
              <p>
                For refund requests or billing questions:<br />
                <strong>{COMPANY_NAME}</strong><br />
                {COMPANY_LOCATION}<br />
                <a href="mailto:vignyx.labs@gmail.com">vignyx.labs@gmail.com</a>
              </p>
            </section>
      </div>
    </PageShell>
  );
}
