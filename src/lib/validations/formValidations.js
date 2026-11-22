/* =========================================================
   VALIDATION UTILITIES
   Purpose: Shared validation functions used by both the
            client-side form (EnquiryForm.js) and the
            server-side API route (/api/enquiry/route.js).
   
   Keeping validation logic centralised ensures client and
   server use identical rules.
========================================================= */

/**
 * Validate a phone number.
 * Strips common formatting characters; requires 10–13 digits.
 *
 * @param {string} value
 * @returns {boolean}
 */
export function isValidPhone(value) {
  if (!value || typeof value !== 'string') return false;
  const digits = value.replace(/[\s\-().+]/g, '');
  return /^\d{10,13}$/.test(digits);
}

/**
 * Validate an email address.
 * Basic format check — not RFC 5322 complete, but sufficient for forms.
 *
 * @param {string} value
 * @returns {boolean}
 */
export function isValidEmail(value) {
  if (!value || typeof value !== 'string') return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/**
 * Validate a required text field (non-empty after trimming).
 *
 * @param {string} value
 * @returns {boolean}
 */
export function isRequired(value) {
  return typeof value === 'string' && value.trim().length > 0;
}
