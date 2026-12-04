/* =========================================================
   SECTION 06: CONTACT / ENQUIRY
   Reference: T08
   Purpose: Two-column enquiry layout.
            Left: company info + contact details.
            Right: validated enquiry form with real
                   submission to /api/enquiry.
   
   Form behaviour:
   - Client-side validation (required, phone, email)
   - Loading state during submission
   - Success message on confirmation
   - Error message on failure
   - Duplicate submission prevention via loading flag
   - No fake success messages — always awaits API response
========================================================= */

'use client';

import { useState } from 'react';
import EnquiryForm from '@/components/shared/EnquiryForm';
import '@/styles/ContactSection.css';

/* Contact details — replace with verified company information */
const CONTACT_INFO = {
  address: {
    line1: "[PLACEHOLDER — Office Address]",
    line2: "Kolkata, West Bengal, India",
    mapsUrl: "https://maps.google.com",
  },
  phone: "[PLACEHOLDER — +91 81588 02407]",
  email: "[PLACEHOLDER — enquiries@ghoshrealtors.com]",
  hours: "Monday – Saturday  ·  10:00 am – 7:00 pm",
  whatsapp: "[PLACEHOLDER — +91 81588 02407]",
};

export default function ContactSection() {
  return (
    <section
      className="contact section-padding"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="container-editorial">
        <div className="contact__layout">

          {/* ── Left column — advisory info ───────────────── */}
          <div className="contact__info">
            {/* Eyebrow */}
            <span className="eyebrow">Private Advisory · Kolkata</span>

            {/* Heading */}
            <h2 className="contact__heading" id="contact-heading">
              A conversation,<br />at your pace.
            </h2>

            {/* Body */}
            <p className="contact__body">
              Tell us a little about what you have in mind. Our team will
              get in touch to understand your requirements.
            </p>

            {/* Contact details */}
            <ul className="contact__details" aria-label="Contact information">

              {/* Address */}
              <li className="contact__detail">
                <span className="contact__detail-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 1.5C5.51 1.5 3.5 3.51 3.5 6c0 3.75 4.5 8.5 4.5 8.5S12.5 9.75 12.5 6c0-2.49-2.01-4.5-4.5-4.5zm0 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" fill="currentColor" />
                  </svg>
                </span>
                <div>
                  <span className="contact__detail-label">Visit the Office</span>
                  <span className="contact__detail-value">{CONTACT_INFO.address.line1}</span>
                  <span className="contact__detail-value">{CONTACT_INFO.address.line2}</span>
                  <a
                    href={CONTACT_INFO.address.mapsUrl}
                    className="contact__maps-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open office location in Google Maps"
                  >
                    Open in maps
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                      <path d="M1 9L9 1M9 1H3M9 1v6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
                    </svg>
                  </a>
                </div>
              </li>

              {/* Phone */}
              <li className="contact__detail">
                <span className="contact__detail-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M13.5 10.5l-2-2a1 1 0 00-1.4 0l-.8.8C8.5 9 7 7.5 6.7 6.7l.8-.8a1 1 0 000-1.4l-2-2A1 1 0 004.1 2.1L2.5 3.7C2.2 4 2 4.5 2.1 5c.5 2.5 2 5 4.4 7.4 2.4 2.4 4.9 3.9 7.4 4.4.5.1 1-.1 1.3-.4l1.6-1.6a1 1 0 00-.3-1.5l-2-1.3h-.01z" fill="currentColor" />
                  </svg>
                </span>
                <div>
                  <span className="contact__detail-label">Call our Advisory Desk</span>
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/[^+\d]/g, '')}`}
                    className="contact__detail-value contact__detail-link"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </li>

              {/* Office hours */}
              <li className="contact__detail">
                <span className="contact__detail-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.25" />
                    <path d="M8 4.5V8l2.5 2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <span className="contact__detail-label">Office Hours</span>
                  <span className="contact__detail-value">{CONTACT_INFO.hours}</span>
                </div>
              </li>

            </ul>
          </div>

          {/* ── Right column — enquiry form ───────────────── */}
          <div className="contact__form-wrap">
            <EnquiryForm whatsapp={CONTACT_INFO.whatsapp} />
          </div>

        </div>
      </div>
    </section>
    /* ── END SECTION 06: CONTACT ────────────────────────── */
  );
}
