/* =========================================================
   SECTION 07: FOOTER
   Reference: T05 — Royalest
========================================================= */

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

const FOOTER_NAV = [
  { label: "Properties", href: "/properties" },
  { label: "Our Presence", href: "/#presence" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Why Us", href: "/#why-choose-us" },
  { label: "Contact", href: "/#contact" },
];

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" r="2" />
      </svg>
    ),
  },
];

export default function FooterSection() {
  const footerRef = useRef(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer || !('IntersectionObserver' in window)) return;

    footer.classList.add('footer--ready');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        footer.classList.add('footer--revealed');
        observer.disconnect();
      }
    }, { threshold: 0.08 });

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  function handleNavClick(e, href) {
    if (href.startsWith("/#") && window.location.pathname === "/") {
      const target = document.querySelector(href.slice(1));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    } else if (href.startsWith("#")) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <>
      {/* ── Contact Banner (Local Asset) ────────────────── */}
      <div
        className="footer-banner"
        aria-label="Get in touch with Ghosh Realtors"
      >
        <div className="footer-banner__bg img-zoom-wrap">
          <Image
            src="/images/footer.jpg"
            alt="Premium residential exterior — Ghosh Realtors"
            fill
            sizes="100vw"
            className="footer-banner__image"
            loading="lazy"
          />
        </div>
        <div className="footer-banner__overlay" aria-hidden="true" />

        <div className="container-editorial footer-banner__content">
          <p className="footer-banner__eyebrow">Begin Your Journey</p>
          <h2 className="footer-banner__heading">
            Let's find your
            <br />
            next address.
          </h2>
          <p className="footer-banner__body">
            Reach out for a private conversation with one of our advisors. No
            pressure, no obligation — just an honest discussion about what you
            are looking for.
          </p>
          <Link
            href="/#contact"
            className="text-cta text-cta-light footer-banner__cta"
            onClick={(e) => handleNavClick(e, "/#contact")}
          >
            Get in Touch
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {/* ── Footer ────────────────────────────────────── */}
      <footer ref={footerRef} className="footer" role="contentinfo">
        <div className="container-editorial">
          <div className="footer__top">
            {/* Logo + description */}
            <div className="footer__brand">
              <Link
                href="/"
                className="footer__logo"
                aria-label="Ghosh Realtors — Home"
              >
                <Image
                  src="/images/ghosh-realtors-emblem.png"
                  alt=""
                  aria-hidden="true"
                  className="footer__logo-mark"
                  width={400}
                  height={260}
                />
                <span className="footer__logo-text">
                  <span className="footer__logo-name">Ghosh Realtors</span>
                  <span className="footer__logo-sub">Kolkata</span>
                </span>
              </Link>
              <p className="footer__desc">
                A private property advisory practice rooted in Kolkata, guided
                by decades of local knowledge and a belief that every property
                decision deserves thoughtful, personal guidance.
              </p>

              <div className="footer__socials" aria-label="Social media">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="footer__social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ghosh Realtors on ${s.label}`}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <nav className="footer__nav" aria-label="Footer navigation">
              <h3 className="footer__nav-heading">Navigate</h3>
              <ul role="list">
                {FOOTER_NAV.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="footer__nav-link"
                      onClick={(e) => handleNavClick(e, link.href)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact details */}
            <div className="footer__contact">
              <h3 className="footer__nav-heading">Contact</h3>
              <div className="footer__contact-items">
                <div className="footer__contact-item">
                  <span className="footer__contact-label">Address</span>
                  <span>Park Street, Kolkata</span>
                  <span>West Bengal 700016, India</span>
                </div>
                <div className="footer__contact-item">
                  <span className="footer__contact-label">Phone</span>
                  <a href="tel:+918158802407" className="footer__contact-link">
                    +91 81588 02407
                  </a>
                </div>
                <div className="footer__contact-item">
                  <span className="footer__contact-label">Email</span>
                  <a
                    href="mailto:enquiries@ghoshrealtors.com"
                    className="footer__contact-link"
                  >
                    enquiries@ghoshrealtors.com
                  </a>
                </div>
                <div className="footer__contact-item">
                  <span className="footer__contact-label">Hours</span>
                  <span>Mon – Sat, 10 am – 7 pm</span>
                </div>
              </div>
            </div>
          </div>

          <div className="footer__sep" />

          <div className="footer__bottom">
            <p className="footer__copy">
              © {new Date().getFullYear()} Ghosh Realtors. All rights reserved.
            </p>
            <div className="footer__legal">
              <a href="/privacy" className="footer__legal-link">
                Privacy Policy
              </a>
              <span aria-hidden="true">·</span>
              <a href="/terms" className="footer__legal-link">
                Terms of Use
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
