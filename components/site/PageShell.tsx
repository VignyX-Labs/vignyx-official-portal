import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { CONTACT_EMAIL } from "@/lib/constants";

type Props = {
  tag: string;
  title: string;
  lead?: React.ReactNode;
  meta?: string;
  help?: boolean;
  children: React.ReactNode;
};

export default function PageShell({ tag, title, lead, meta, help = true, children }: Props) {
  return (
    <>
      <SiteHeader />
      <main className="page">
        <div className="wrap">
          <div className="page-hd pagein">
            <span className="tag"><i />{tag}</span>
            <h1>{title}</h1>
            {lead && <p className="lead">{lead}</p>}
            {meta && <span className="meta">{meta}</span>}
          </div>
          <div className="sheet pagein d1">{children}</div>
          {help && (
            <div className="help pagein d2">
              <div>
                <b>Questions? We reply fast.</b>
                <span>Write to {CONTACT_EMAIL} or message us on WhatsApp.</span>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a className="btn s" href={`mailto:${CONTACT_EMAIL}`}>Email us</a>
                <a className="btn p" href="https://wa.me/919515585898">WhatsApp</a>
              </div>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
