"use client";

import { useState } from "react";

const links = [
  { label: "Solutions", href: "/#solutions" },
  { label: "AI Bill Reader", href: "/#bill" },
  { label: "Chains & godowns", href: "/#flow" },
  { label: "Why us", href: "/#different" },
  { label: "C&F", href: "/#cnf" },
  { label: "Plans", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

const drawerLinks = [
  { label: "Solutions", href: "/#solutions" },
  { label: "AI Bill Reader", href: "/#bill" },
  { label: "Chains & godowns", href: "/#flow" },
  { label: "Why VignyX Labs", href: "/#different" },
  { label: "C&F & pharma", href: "/#cnf" },
  { label: "Plans", href: "/#pricing" },
  { label: "Guides", href: "/guides" },
  { label: "Contact & help", href: "/contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap">
        <div className="nav">
          <a className="logo" href="/" aria-label="VignyX Labs home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mark.png" alt="" />
            VignyX<span className="lb">Labs</span>
          </a>
          <nav className="links" aria-label="Main">
            {links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="navcta">
            <a className="btn s" href="/contact">Book a demo</a>
            <a className="btn p" href="/#contact">Start free month</a>
          </div>
          <button
            className="menu"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="drawer"
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
        <nav id="drawer" className={open ? "open" : ""} aria-label="Mobile">
          {drawerLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
