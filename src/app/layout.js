/* =========================================================
   ROOT LAYOUT — Ghosh Realtors
   Sets up HTML metadata, font preconnections, and bundles
   all component and section stylesheets for global styling.
========================================================= */

import './globals.css';
import '@/styles/SectionHeading.css';
import '@/styles/Header.css';
import '@/styles/ExploreBar.css';
import '@/styles/Hero.css';
import '@/styles/GeographicalPresence.css';
import '@/styles/About.css';
import '@/styles/Services.css';
import '@/styles/WhyChooseUs.css';
import '@/styles/ContactSection.css';
import '@/styles/EnquiryForm.css';
import '@/styles/Properties.css';
import '@/styles/PropertyDetail.css';
import '@/styles/Footer.css';

/** @type {import('next').Metadata} */
export const metadata = {
  title: 'Ghosh Realtors — Private Property Advisory · Kolkata',
  description:
    'A considered collection of residences, chosen with care and guided by a relationship built over generations. Private property advisory in Kolkata.',
  keywords: 'Ghosh Realtors, luxury real estate Kolkata, property advisory Kolkata, Alipore, Ballygunge, New Town residences',
  openGraph: {
    title: 'Ghosh Realtors — Private Property Advisory · Kolkata',
    description:
      'A considered collection of residences, chosen with care and guided by a relationship built over generations.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
