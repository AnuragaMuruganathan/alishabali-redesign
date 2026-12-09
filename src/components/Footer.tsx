import { CONTACT, NAV } from "@/data/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__row">
        <a href="#home" className="site-footer__logo" aria-label="Al-Isha Bali, back to top" translate="no">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-al-isha.png" alt="Al-Isha" width={160} height={46} loading="lazy" />
        </a>
        <nav className="site-footer__links" aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="site-footer__base">
        <div className="site-footer__contact">
          <a href={CONTACT.phone1Href}>{CONTACT.phone1}</a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp {CONTACT.phone2}
          </a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>
        <span className="site-footer__copy">© 2026 <span translate="no">Al-Isha</span> Bali, home for spiritual travelers</span>
      </div>
    </footer>
  );
}
