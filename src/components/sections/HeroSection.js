/* =========================================================
   SECTION 01: HERO
   Reference: T00
   Purpose: Primary brand introduction featuring:
            - Full-bleed architectural living room photograph
            - Left-weighted dark gradient overlay
            - Gold line eyebrow ("PRIVATE PROPERTY ADVISORY · KOLKATA")
            - Editorial serif headline ("A home is more than an address.")
            - Subtitle ("A considered collection of residences...")
            - Text CTA ("EXPLORE THE COLLECTION →")
            - Centered Docked Explore Bar at the bottom
========================================================= */

'use client';

import Image from 'next/image';
import Header from '@/components/layout/Header';
import ExploreBar from '@/components/layout/ExploreBar';

export default function HeroSection() {
  function handleCollectionClick(e) {
    e.preventDefault();
    document.querySelector('#presence')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      {/* ── Top Navigation Bar (Static in Hero) ─────────── */}
      <Header />

      {/* ── Hero Section ────────────────────────────────── */}
      <section
        id="hero"
        className="hero"
        aria-label="Ghosh Realtors — Private Property Advisory Kolkata"
      >
        {/* Background Photograph — Local Asset (T00 Reference) */}
        <div className="hero__media">
          <Image
            src="/images/hero-bg.jpg"
            alt="Warm architectural living room interior — Ghosh Realtors, Kolkata"
            fill
            priority
            sizes="100vw"
            className="hero__img"
          />
        </div>

        {/* Left-weighted Dark Overlay */}
        <div className="hero__overlay" aria-hidden="true" />

        {/* Hero Editorial Content */}
        <div className="container-editorial hero__container">
          <div className="hero__content">
            {/* Eyebrow */}
            <p className="hero__eyebrow">
              <span className="hero__eyebrow-line" aria-hidden="true" />
              Private Property Advisory · Kolkata
            </p>

            {/* Main Headline (Exact T00) */}
            <h1 className="hero__title">
              A home is more than<br />
              an address.
            </h1>

            {/* Description (Exact T00) */}
            <p className="hero__intro">
              A considered collection of residences, chosen with care and guided by a
              relationship built over generations.
            </p>

            {/* CTA Link (Exact T00) */}
            <a
              href="#presence"
              className="hero__cta"
              onClick={handleCollectionClick}
            >
              Explore the Collection
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* ── Explore Bar Docked at Bottom of Hero (Centered) ── */}
        <div className="container-editorial hero__dock">
          <ExploreBar />
        </div>
      </section>
      {/* ── END SECTION 01: HERO ───────────────────────── */}
    </>
  );
}
