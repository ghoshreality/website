/* =========================================================
   ROUTE: /properties
   Purpose: Dedicated Property Listing page for Ghosh Realtors.
========================================================= */

import PropertyListingPage from '@/components/sections/PropertyListingPage';

/** @type {import('next').Metadata} */
export const metadata = {
  title: 'Discover Properties — Ghosh Realtors · Kolkata',
  description:
    'Explore a curated collection of residential properties across Kolkata, including Ballygunge, Alipore, New Town, Salt Lake, EM Bypass, and Tollygunge.',
};

export default function PropertiesRoute() {
  return <PropertyListingPage />;
}
