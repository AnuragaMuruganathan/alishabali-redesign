"use client";

import { useEffect, useState } from "react";
import { NAV } from "@/data/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const ids = ["home", ...NAV.map((n) => n.href.slice(1)), "contact"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="#home" className="site-header__logo" aria-label="Al-Isha Bali, back to top" translate="no">
          {/* Original logo file from the client's site */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-al-isha.png" alt="Al-Isha" width={185} height={53} />
        </a>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="nav__link"
              aria-current={active === n.href.slice(1) ? "true" : undefined}
            >
              {n.label}
            </a>
          ))}
          <a href="#contact" className="btn btn--white btn--sm">
            Book now
          </a>
        </nav>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            {open ? (
              <path d="M6 6 L20 20 M20 6 L6 20" />
            ) : (
              <path d="M3 8 H23 M3 13 H23 M3 18 H23" />
            )}
          </svg>
        </button>
      </div>
      <div id="mobile-nav" className="mobile-nav" data-open={open} aria-hidden={!open}>
        {[...NAV, { href: "#contact", label: "Book now" }].map((n) => (
          <a key={n.label} href={n.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
      </div>
    </header>
  );
}
