/* =========================================================
   HOME PAGE — Ghosh Realtors
   Phase 1 Delivery: Premium Editorial Landing Page
   
   Architecture:
   - StickyMorphBar: Handles the morphing Explore / Nav interaction
   - Section 01: Hero (Header + Editorial Hero + Docked Explore Bar)
   - Section 02: Geographical Presence (Kolkata + Bengal Expansion)
   - Section 03: About & Statistics Band
   - Section 04: Photographic Services Grid
   - Section 05: Why Choose Us (The Ghosh Difference)
   - Section 06: Contact / Advisory Enquiry
   - Section 07: Footer & Contact Banner
========================================================= */

'use client';

import useScrollReveal from '@/hooks/useScrollReveal';

/* ── Layout & Sections ────────────────────────────────── */
import StickyMorphBar        from '@/components/layout/StickyMorphBar';
import HeroSection           from '@/components/sections/HeroSection';
import GeographicalPresence  from '@/components/sections/GeographicalPresence';
import AboutSection          from '@/components/sections/AboutSection';
import ServicesSection       from '@/components/sections/ServicesSection';
import WhyChooseUs           from '@/components/sections/WhyChooseUs';
import ContactSection        from '@/components/sections/ContactSection';
import FooterSection         from '@/components/sections/FooterSection';

export default function HomePage() {
  /* Activate scroll-triggered reveal animations */
  useScrollReveal();

  return (
    <main>
      {/* =========================================================
          SPECIAL INTERACTION: STICKY MORPHING BAR
          - Hidden while user is on Hero
          - User scrolls past Hero -> Becomes Sticky Explore Bar
          - Mouse enters / focus -> Morphs into Navigation Bar
          - Mouse leaves -> Returns to Sticky Explore Bar
          - Remains sticky during further scrolling
      ========================================================= */}
      <StickyMorphBar />

      {/* =========================================================
          SECTION 01: HERO
          Reference: T00
      ========================================================= */}
      <HeroSection />

      {/* =========================================================
          SECTION 02: GEOGRAPHICAL PRESENCE
          Reference: T02 adapted to T00
      ========================================================= */}
      <GeographicalPresence />

      {/* =========================================================
          SECTION 03: ABOUT & STATISTICS
          Reference: T07
      ========================================================= */}
      <AboutSection />

      {/* =========================================================
          SECTION 04: SERVICES
          Reference: T03
      ========================================================= */}
      <ServicesSection />

      {/* =========================================================
          SECTION 05: WHY CHOOSE US
          Reference: T00 / T07 / T08
      ========================================================= */}
      <WhyChooseUs />

      {/* =========================================================
          SECTION 06: CONTACT / ENQUIRY
          Reference: T08
      ========================================================= */}
      <ContactSection />

      {/* =========================================================
          SECTION 07: FOOTER
          Reference: T05
      ========================================================= */}
      <FooterSection />
    </main>
  );
}
