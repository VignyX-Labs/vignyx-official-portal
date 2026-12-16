import type { Metadata } from "next";
import PageShell from "@/components/site/PageShell";

export const metadata: Metadata = {
  title: "Delete Your Account",
  description:
    "How to request deletion of your VignyX account and associated data.",
  alternates: {
    canonical: "/delete-account",
  },
};

export default function DeleteAccount() {
  return (
    <PageShell tag="Legal" title="Delete Your Account" lead="For users of the VignyX app by VignyX Labs. How to remove your account and data.">
      <div className="doc">
            <section>
                <h2>How to Request Deletion</h2>
                <ol>
                  <li>
                    Send an email to{" "}
                    <a href="mailto:vignyx.labs@gmail.com">
                      vignyx.labs@gmail.com
                    </a>{" "}
                    with the subject line <strong>&ldquo;Delete my account&rdquo;</strong>.
                  </li>
                  <li>
                    Send it from the email address registered to your VignyX account, and include the
                    phone number or username you sign in with so we can verify it&apos;s you.
                  </li>
                  <li>
                    We will confirm your request and permanently delete your account within{" "}
                    <strong>30 days</strong>. You will receive a confirmation email once it is done.
                  </li>
                </ol>
              </section>

            <section>
                <h2>What Gets Deleted</h2>
                <ul>
                  <li>Your account and sign-in credentials</li>
                  <li>Personal information (name, email address, phone number)</li>
                  <li>Photos of medicine labels and documents you scanned or uploaded</li>
                  <li>Your inventory records, sales history, and app activity</li>
                </ul>
              </section>

            <section>
                <h2>What We Retain</h2>
                <p>
                  Billing and invoice records (such as GST invoices) are retained for the period
                  required by applicable Indian tax and accounting laws, even after account deletion.
                  These records are kept only for legal compliance and are not used for any other
                  purpose.
                </p>
              </section>

            <section>
                <h2>Deleting Specific Data Only</h2>
                <p>
                  If you want certain data removed (for example, uploaded photos or specific records)
                  without deleting your whole account, email us at the same address describing what you
                  would like removed, and we will process it the same way.
                </p>
              </section>

            <section>
                <h2>Contact</h2>
                <p>
                  For any questions about data deletion, contact us at:<br />
                  <a href="mailto:vignyx.labs@gmail.com">vignyx.labs@gmail.com</a>
                </p>
              </section>
      </div>
    </PageShell>
  );
}
