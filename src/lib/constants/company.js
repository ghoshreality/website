/* =========================================================
   SHARED CONSTANTS — Ghosh Realtors
   Purpose: Centralised constant definitions shared across
            components and utilities.
   
   Update this file when company information is confirmed.
   All [PLACEHOLDER] values must be replaced before launch.
========================================================= */

export const COMPANY = {
  name:        'Ghosh Realtors',
  tagline:     'Private Property Advisory · Kolkata',
  established: 1989,

  /* ── Contact — [PLACEHOLDER] until confirmed ───────── */
  phone:     '[PLACEHOLDER — +91 XXXXX XXXXX]',
  email:     '[PLACEHOLDER — enquiries@ghoshrealtors.com]',
  whatsapp:  '[PLACEHOLDER — +91 XXXXX XXXXX]',

  address: {
    line1: '[PLACEHOLDER — Office Address]',
    city:  'Kolkata',
    state: 'West Bengal',
    pin:   '[PLACEHOLDER]',
    mapsUrl: 'https://maps.google.com',
  },

  hours: 'Monday – Saturday  ·  10:00 am – 7:00 pm',

  social: {
    instagram: '[PLACEHOLDER — https://instagram.com/ghoshrealtors]',
    facebook:  '[PLACEHOLDER — https://facebook.com/ghoshrealtors]',
    linkedin:  '[PLACEHOLDER — https://linkedin.com/company/ghoshrealtors]',
  },
};

/* Kolkata localities currently served */
export const KOLKATA_LOCALITIES = [
  'New Town',
  'Rajarhat',
  'Salt Lake',
  'Ballygunge',
  'Tollygunge',
  'EM Bypass',
  'Behala',
];

/* Future West Bengal expansion areas */
export const EXPANSION_AREAS = [
  'Howrah',
  'Durgapur',
  'Siliguri',
  'Asansol',
  'Haldia',
];

/* Service categories */
export const SERVICE_CATEGORIES = [
  'Residential Properties',
  'Commercial Properties',
  'Buying & Selling',
  'Rental & Leasing',
  'Property Investment',
  'Property Consultation',
];
