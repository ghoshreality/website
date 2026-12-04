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
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export const NAV_LINKS = [
  { label: 'Properties', href: '/properties' },
  { label: 'Kolkata',    href: '/#presence'  },
  { label: 'Our story',  href: '/#about'     },
  { label: 'Contact',    href: '/#contact'   },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  function handleNavClick(e, href) {
    setMobileOpen(false);
    if (href.startsWith('/#') && pathname === '/') {
      const hash = href.slice(1);
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  return (
    <header className="header" role="banner">
      <div className="container-editorial header__inner">
        {/* ── Logo ── */}
        <Link href="/" className="header__logo" aria-label="Ghosh Realtors — Home">
          <Image
            src="/images/ghosh-realtors-emblem.png"
            alt=""
            aria-hidden="true"
            className="header__logo-mark"
            width={400}
            height={260}
          />
          <span className="header__logo-text">
            <span className="header__logo-name">Ghosh Realtors</span>
            <span className="header__logo-sub">Kolkata · Since 1989</span>
          </span>
        </Link>

        {/* ── Desktop Navigation ── */}
        <nav className="header__nav" aria-label="Primary navigation">
          <ul className="header__nav-list" role="list">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/properties' && pathname?.startsWith('/properties');
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`header__nav-link ${isActive ? 'header__nav-link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* ── Right Actions ── */}
        <div className="header__actions">
          {/* Search icon — navigates to Property Listing page */}
          <Link
            href="/properties"
            className="header__search-btn"
            aria-label="Browse properties"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </Link>

          {/* Private Enquiry CTA */}
          <Link
            href="/#contact"
            className="header__cta"
            onClick={(e) => handleNavClick(e, '/#contact')}
          >
            Private Enquiry
          </Link>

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
              <Link
                href={link.href}
                className="header__mobile-link"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#contact"
          className="header__cta header__mobile-cta"
          onClick={(e) => handleNavClick(e, '/#contact')}
        >
          Private Enquiry
        </Link>
      </div>
    </header>
  );
}
