/* =========================================================
   COMPONENT: StickyMorphBar
   Reference: T00
   
   Lifecycle & State Transitions:
   1. User is on Hero Section:
      -> Sticky bar is hidden (transform: translateY(-100%))
   2. User scrolls beyond Hero:
      -> STICKY EXPLORE BAR becomes active and fixed at top
   3. Mouse enters or keyboard focus enters sticky bar:
      -> Morphs into NAVIGATION BAR (logo, nav links, enquiry CTA)
   4. Mouse leaves or focus leaves sticky bar:
      -> Morphs back into STICKY EXPLORE BAR
   5. User scrolls further down:
      -> REMAINS STICKY as the Explore Bar (ready to morph on hover)
   6. User scrolls back up into Hero:
      -> Sticky bar hides; original hero & header resume control
========================================================= */

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { NAV_LINKS } from '@/components/layout/Header';
import { EXPLORE_COLUMNS } from '@/components/layout/ExploreBar';

export default function StickyMorphBar() {
  /* Is user scrolled past the hero section? */
  const [isPastHero, setIsPastHero] = useState(false);

  /* Is the sticky bar currently morphed into the Navigation Bar? */
  const [isMorphed, setIsMorphed] = useState(false);

  /* Mobile menu open state */
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const containerRef = useRef(null);
  const leaveTimeoutRef = useRef(null);

  /* ── 1. Scroll Detection ────────────────────────────────── */
  useEffect(() => {
    function handleScroll() {
      const hero = document.getElementById('hero');
      if (!hero) return;

      const rect = hero.getBoundingClientRect();
      // When the bottom of the hero scrolls up past the top bar (<= 80px)
      const past = rect.bottom <= 80;
      setIsPastHero(past);

      // If scrolling back up into hero, reset morphed & mobile states
      if (!past) {
        setIsMorphed(false);
        setMobileMenuOpen(false);
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ── 2. Hover / Focus Morph Handlers (Shared Boundary) ── */
  const handleMouseEnter = useCallback(() => {
    clearTimeout(leaveTimeoutRef.current);
    setIsMorphed(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    // 120ms debounce prevents flickering across child element boundaries
    leaveTimeoutRef.current = setTimeout(() => {
      setIsMorphed(false);
    }, 120);
  }, []);

  const handleFocusCapture = useCallback(() => {
    clearTimeout(leaveTimeoutRef.current);
    setIsMorphed(true);
  }, []);

  const handleBlurCapture = useCallback((e) => {
    if (!containerRef.current?.contains(e.relatedTarget)) {
      leaveTimeoutRef.current = setTimeout(() => {
        setIsMorphed(false);
      }, 120);
    }
  }, []);

  useEffect(() => () => clearTimeout(leaveTimeoutRef.current), []);

  /* ── 3. Smooth Nav Link Click ────────────────────────── */
  function handleNavClick(e, href) {
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  }

  function handleExploreClick() {
    const target = document.querySelector('#presence') || document.querySelector('#contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div
      ref={containerRef}
      className={[
        'sticky-morph-bar',
        isPastHero ? 'sticky-morph-bar--visible' : '',
        isMorphed ? 'sticky-morph-bar--morphed' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
      role="region"
      aria-label="Sticky Explore and Navigation Bar"
    >
      <div className="container-editorial sticky-morph-bar__inner">

        {/* ══════════════════════════════════════════════════
            STATE B: STICKY EXPLORE BAR (Default when sticky)
        ══════════════════════════════════════════════════ */}
        <div
          className="sticky-morph-bar__explore-layer"
          aria-hidden={isMorphed}
        >
          {/* Subtle brand mark on the left */}
          <div className="sticky-morph-bar__brand-badge">
            <span className="header__logo-mark" aria-hidden="true">G</span>
            <span className="header__logo-name hidden md:inline">Ghosh Realtors</span>
          </div>

          {/* 4 Filter Columns */}
          <div className="explore-bar__grid" style={{ flex: 1 }}>
            {EXPLORE_COLUMNS.map((col) => (
              <div key={col.label} className="explore-bar__item" tabIndex={0}>
                <span className="explore-bar__label">{col.label}</span>
                <span className="explore-bar__value">{col.value}</span>
              </div>
            ))}

            {/* Explore Button */}
            <button
              type="button"
              className="explore-bar__btn"
              aria-label="Explore Kolkata properties"
              onClick={handleExploreClick}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              Explore
            </button>
          </div>

          {/* Subtle hint telling user hovering reveals full navigation */}
          <span className="sticky-morph-bar__hint hidden lg:inline" aria-hidden="true">
            Hover for Menu ↓
          </span>
        </div>


        {/* ══════════════════════════════════════════════════
            STATE C: NAVIGATION BAR (Revealed on hover/focus)
        ══════════════════════════════════════════════════ */}
        <div
          className="sticky-morph-bar__nav-layer header__inner"
          aria-hidden={!isMorphed}
        >
          {/* Logo */}
          <Link href="/" className="header__logo" aria-label="Ghosh Realtors — Home">
            <span className="header__logo-mark" aria-hidden="true">G</span>
            <span className="header__logo-text">
              <span className="header__logo-name">Ghosh Realtors</span>
              <span className="header__logo-sub">Kolkata · Since 1989</span>
            </span>
          </Link>

          {/* Nav links */}
          <nav className="header__nav" aria-label="Sticky site navigation">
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

          {/* Actions */}
          <div className="header__actions">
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
            <a
              href="#contact"
              className="header__cta"
              onClick={(e) => handleNavClick(e, '#contact')}
            >
              Private Enquiry
            </a>
          </div>
        </div>


        {/* ══════════════════════════════════════════════════
            MOBILE BAR (Touch devices)
        ══════════════════════════════════════════════════ */}
        <div className="sticky-morph-bar__mobile-bar">
          <button
            type="button"
            className="sticky-morph-bar__mobile-trigger"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
          >
            <span className="header__logo-mark" aria-hidden="true">G</span>
            <span>Ghosh Realtors</span>
            <span className="sticky-morph-bar__mobile-tag">Menu ↓</span>
          </button>
          <a
            href="#contact"
            className="btn-primary"
            style={{ fontSize: '0.625rem', padding: '0.5rem 1rem' }}
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Enquiry
          </a>
        </div>

      </div>

      {/* Mobile Drawer when opened on sticky bar */}
      {mobileMenuOpen && (
        <div className="header__mobile-drawer open" style={{ display: 'block' }}>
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
        </div>
      )}
    </div>
  );
}
