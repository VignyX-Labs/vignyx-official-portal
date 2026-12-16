"use client";

import { useState } from "react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { useLeadForm } from "@/lib/useLeadForm";
import { useToast } from "@/components/ui/Toast";
import { trackEvent } from "@/lib/analytics";
import { whatsAppLink, CONTACT_EMAIL, INSTAGRAM_URL, INSTAGRAM_HANDLE } from "@/lib/constants";

const contactInfo = [
  { icon: "✉️", label: "Email for help and sales", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: "💬", label: "WhatsApp", value: "+91 95155 85898", href: whatsAppLink("Hi, I want to know more about VignyX") },
  { icon: "📸", label: "Instagram", value: INSTAGRAM_HANDLE, href: INSTAGRAM_URL },
  { icon: "📍", label: "Office", value: "Tirupati, Andhra Pradesh, India", href: null },
];

const businessTypes = [
  "Retail Pharmacy / Medical Store",
  "Pharmacy Chain",
  "Hospital Pharmacy / Nursing Home",
  "Warehouse / Godown",
  "Pharma Distributor",
  "C&F Agent",
  "Pharma Company",
];

const inventoryMethods = [
  "Manual register",
  "Excel / spreadsheet",
  "Marg / another software",
  "None",
];

const billingVolumes = [
  "Under ₹1L / month",
  "₹1L – ₹5L / month",
  "₹5L – ₹20L / month",
  "Over ₹20L / month",
  "Prefer not to say",
];

export default function ContactPageClient() {
  const [form, setForm] = useState({
    name: "",
    shop: "",
    phone: "",
    message: "",
    businessType: "",
    city: "",
    inventoryMethod: "",
    billingVolume: "",
    website: "", // honeypot
  });
  const [submitted, setSubmitted] = useState(false);
  const { submit, loading } = useLeadForm();
  const toast = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await submit({ formType: "contact", ...form });

    if (result.success) {
      setSubmitted(true);
      trackEvent("lead_submit", { formType: "contact" });
    } else {
      toast.error(result.error ?? "Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <SiteHeader />
      <main className="page">
        <div className="wrap">
          <div className="page-hd pagein">
            <span className="tag"><i />Contact &amp; help</span>
            <h1>Let&apos;s talk about your business</h1>
            <p className="lead">
              Book a free demo of VignyX for your pharmacy, chain, hospital, godown, distributorship, C&amp;F or pharma company.
              Ask about plans and pricing, or get help with the app. We reply within 4 working hours.
            </p>
          </div>

          <div className="contact-grid">
            <div className="pagein d1">
              <div className="cinfo">
                {contactInfo.map((item) => (
                  <div key={item.label} className="ci">
                    <span className="ic" aria-hidden="true">{item.icon}</span>
                    <div>
                      <small>{item.label}</small>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          onClick={() => trackEvent("cta_click", { cta: item.label, location: "contact_page" })}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <b>{item.value}</b>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="demo">
                <b>See it live in 15 minutes</b>
                <p>We walk you through billing, the AI bill reader, stock and the C&amp;F tabs on a WhatsApp video call, using your own medicines.</p>
                <a
                  className="btn s"
                  href={whatsAppLink("Hi, I want a demo of VignyX")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("cta_click", { cta: "whatsapp", location: "contact_page" })}
                >
                  Book a demo on WhatsApp
                </a>
              </div>
            </div>

            <div className="pagein d2">
              {submitted ? (
                <div className="sent">
                  <div className="tick" aria-hidden="true">✓</div>
                  <h2>Message sent</h2>
                  <p>We&apos;ll reply within 4 working hours on WhatsApp or email.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="cform" noValidate>
                  <div style={{ position: "absolute", left: -9999 }} aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input id="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
                  </div>
                  <div className="two">
              <label htmlFor="name">
                Your name
                <input
                  id="name"
                  type="text" required
                  placeholder="Dr. Ramesh Kumar"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>
              <label htmlFor="shop">
                Business name
                <input
                  id="shop"
                  type="text"
                  placeholder="Ramesh Medical Stores"
                  value={form.shop}
                  onChange={(e) => setForm({ ...form, shop: e.target.value })}
                />
              </label>
                  </div>
                  <div className="two">
              <label htmlFor="phone">
                WhatsApp number
                <input
                  id="phone"
                  type="tel" required
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </label>
              <label htmlFor="city">
                City
                <input
                  id="city"
                  type="text" required
                  placeholder="Tirupati"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </label>
                  </div>
                  <div className="two">
              <label htmlFor="businessType">
                Business type
                <select
                  id="businessType" required
                  value={form.businessType}
                  onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                >
                  <option value="" disabled>Select one</option>
                  {businessTypes.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>
              <label htmlFor="inventoryMethod">
                How you manage stock today
                <select
                  id="inventoryMethod" required
                  value={form.inventoryMethod}
                  onChange={(e) => setForm({ ...form, inventoryMethod: e.target.value })}
                >
                  <option value="" disabled>Select one</option>
                  {inventoryMethods.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>
                  </div>
              <label htmlFor="billingVolume">
                Monthly billing (optional)
                <select
                  id="billingVolume"
                  value={form.billingVolume}
                  onChange={(e) => setForm({ ...form, billingVolume: e.target.value })}
                >
                  <option value="">Select one</option>
                  {billingVolumes.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>
                  <label htmlFor="message">
                    Message
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Tell us about your business and what you need..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </label>
                  <button type="submit" disabled={loading} className="btn p">
                    {loading ? "Sending..." : "Send message"}
                  </button>
                  <p className="fine">No spam. We use your number only to reply about VignyX.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
