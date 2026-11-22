/* =========================================================
   COMPONENT: Header / Navigation
   Reference: T00
   Purpose: Primary website header matching reference T00:
            - Monogram square [G] + "Ghosh Realtors" wordmark
            - Navigation links (Properties, Kolkata, Our story, Contact)
            - Search icon
            - "PRIVATE ENQUIRY" button
========================================================= */

'use client';

import { useState } from 'react';
import Link from 'next/link';

export const NAV_LINKS = [
  { label: 'Properties', href: '#presence' },
  { label: 'Kolkata',    href: '#presence' },
  { label: 'Our story',  href: '#about'    },
  { label: 'Contact',    href: '#contact'  },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleNavClick(e, href) {
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      setMobileOpen(false);
    }
  }

  return (
    <header className="header" role="banner">
      <div className="container-editorial header__inner">
        {/* ── Logo ── */}
        <Link href="/" className="header__logo" aria-label="Ghosh Realtors — Home">
          <span className="header__logo-mark" aria-hidden="true">G</span>
          <span className="header__logo-text">
            <span className="header__logo-name">Ghosh Realtors</span>
            <span className="header__logo-sub">Kolkata · Since 1989</span>
          </span>
        </Link>

        {/* ── Desktop Navigation ── */}
        <nav className="header__nav" aria-label="Primary navigation">
          <ul className="header__nav-list" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="header__nav-link"
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Right Actions ── */}
        <div className="header__actions">
          {/* Search icon */}
          <button
            type="button"
            className="header__search-btn"
            aria-label="Search properties"
            onClick={(e) => handleNavClick(e, '#presence')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          {/* Private Enquiry CTA */}
          <a
            href="#contact"
            className="header__cta"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Private Enquiry
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            className={`header__burger ${mobileOpen ? 'open' : ''}`}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="header__burger-line" />
            <span className="header__burger-line" />
            <span className="header__burger-line" />
          </button>
        </div>
      </div>

      {/* ── Mobile Drawer ── */}
      <div className={`header__mobile-drawer ${mobileOpen ? 'open' : ''}`} aria-hidden={!mobileOpen}>
        <ul className="header__mobile-list" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="header__mobile-link"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="header__cta header__mobile-cta"
          onClick={(e) => handleNavClick(e, '#contact')}
        >
          Private Enquiry
        </a>
      </div>
    </header>
  );
}
