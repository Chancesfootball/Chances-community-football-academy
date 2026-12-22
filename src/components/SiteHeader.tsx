"use client";

import { useState } from "react";
import { BrandMark } from "./BrandMark";

const LINKS = [
  { href: "/#mission", label: "Our mission" },
  { href: "/#why", label: "Why we do this" },
  { href: "/#how", label: "How it works" },
  { href: "/#sessions", label: "Sessions" },
  { href: "/#who", label: "Who it's for" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#register", label: "Player form" },
  { href: "/#support", label: "Support" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="/">
          <BrandMark className="brand-mark" />
          <span className="brand-text">
            <strong>Chances Academy</strong>
            <span>Sydenham &amp; Penge</span>
          </span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? "✕" : "☰"}
        </button>
        <nav id="site-nav" className={`site-nav${open ? " open" : ""}`}>
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
