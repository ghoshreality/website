/* =========================================================
   COMPONENT: EnquiryForm
   Reference: T08
   Purpose: Validated enquiry form submitted to /api/enquiry.
   
   Fields:
   - Full name (required)
   - Phone number (required, validated)
   - Email address (optional, validated when present)
   - Enquiry category (required)
   - Additional message (optional)
   
   States:
   - Idle: empty form
   - Submitting: loading spinner, button disabled
   - Success: confirmation message, form reset
   - Error: inline error message, form re-enabled
   
   Validation:
   - Required fields checked before submission
   - Phone: must contain 10+ digits
   - Email: standard format when provided
   
   Security:
   - No API keys exposed in this file
   - Submission goes to /api/enquiry (server-side route handler)
========================================================= */

'use client';

import { useState } from 'react';
import '@/styles/EnquiryForm.css';

/* Enquiry category options */
const CATEGORIES = [
  'Buying a property',
  'Schedule a site visit',
  'Brochure / floor plan request',
  'Selling a property',
  'Renting / Leasing',
  'Property investment',
  'General consultation',
  'Other',
];

/* Initial empty form state */
const INITIAL_FORM = {
  fullName:  '',
  phone:     '',
  email:     '',
  category:  '',
  message:   '',
};

/* ── Validation helpers ──────────────────────────────── */
function validatePhone(value) {
  // Strip spaces, dashes, brackets; require 10+ digits
  const digits = value.replace(/[\s\-().+]/g, '');
  return /^\d{10,13}$/.test(digits);
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/**
 * EnquiryForm
 *
 * @param {string} whatsapp - WhatsApp phone number (with country code)
 * @param {object} [propertyContext] - Optional { id, name, slug, location } when used on /properties/[slug]
 * @param {string} [defaultCategory] - Optional preselected enquiry category
 * @param {string} [heading] - Optional form heading override
 */
export default function EnquiryForm({
  whatsapp,
  propertyContext = null,
  defaultCategory = '',
  heading = 'Tell us what you are looking for.',
}) {
  const [form, setForm] = useState({
    ...INITIAL_FORM,
    category: defaultCategory || '',
  });
  const [errors, setErrors]   = useState({});
  const [status, setStatus]   = useState('idle'); // idle | submitting | success | error
  const [apiError, setApiError] = useState('');

  /* ── Field change handler ──────────────────────────── */
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear individual field error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  /* ── Client-side validation ────────────────────────── */
  function validate() {
    const newErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    }

    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!validatePhone(form.phone)) {
      newErrors.phone = 'Please enter a valid phone number.';
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!validateEmail(form.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!form.category) {
      newErrors.category = 'Please select an enquiry type.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  /* ── Form submission ───────────────────────────────── */
  async function handleSubmit(e) {
    e.preventDefault();

    if (status === 'submitting') return; // Prevent duplicate submissions
    if (!validate()) return;

    setStatus('submitting');
    setApiError('');

    try {
      const payload = {
        ...form,
        ...(propertyContext?.name ? { propertyName: propertyContext.name } : {}),
        ...(propertyContext?.slug ? { propertySlug: propertyContext.slug } : {}),
      };

      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        // Server returned an error
        const validationMessage = data.errors && Object.values(data.errors)[0];
        throw new Error(validationMessage || data.message || 'Something went wrong. Please try again.');
      }

      if (data.success !== true) {
        throw new Error(data.message || 'Unable to confirm delivery. Please try again.');
      }

      // Success — show confirmation and reset form
      setStatus('success');
      setForm({
        ...INITIAL_FORM,
        category: defaultCategory || '',
      });
    } catch (err) {
      setStatus('error');
      setApiError(err.message || 'Unable to submit at this time. Please call us directly.');
    }
  }

  /* ── WhatsApp message ───────────────────────────────── */
  function buildWhatsAppUrl() {
    const number = (whatsapp || '').replace(/[^+\d]/g, '');
    const contextText = propertyContext?.name
      ? `Hello, I would like to enquire about ${propertyContext.name} (${propertyContext.slug}) with Ghosh Realtors.`
      : 'Hello, I would like to enquire about a property with Ghosh Realtors.';
    const message = encodeURIComponent(contextText);
    return `https://wa.me/${number}?text=${message}`;
  }

  /* ── Success state ──────────────────────────────────── */
  if (status === 'success') {
    return (
      <div className="enquiry-form enquiry-form--success" role="alert" aria-live="polite">
        <div className="enquiry-form__success-icon" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" stroke="var(--color-accent)" strokeWidth="1.25" />
            <path d="M10 16l4 4 8-8" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="enquiry-form__success-heading">Thank you for reaching out.</h3>
        <p className="enquiry-form__success-body">
          We have received your enquiry and will be in touch shortly.
          If you need an immediate response, please call or message us on WhatsApp.
        </p>
        <button
          className="btn-outline enquiry-form__reset-btn"
          onClick={() => setStatus('idle')}
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  /* ── Form ───────────────────────────────────────────── */
  return (
    <div className="enquiry-form">
      <h3 className="enquiry-form__heading">{heading}</h3>

      {propertyContext?.name && (
        <div className="enquiry-form__context" role="note">
          <span className="enquiry-form__context-label">Project Reference</span>
          <span className="enquiry-form__context-value">
            {propertyContext.name}
            {propertyContext.location ? ` · ${propertyContext.location}` : ''}
          </span>
        </div>
      )}

      <form
        className="enquiry-form__form"
        onSubmit={handleSubmit}
        noValidate
        aria-label="Property enquiry form"
      >
        {/* Row 1: Full name + Phone */}
        <div className="enquiry-form__row">
          <div className="form-field">
            <label htmlFor="fullName" className="form-label">
              Full Name <span aria-label="required">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              className={`form-input ${errors.fullName ? 'error' : ''}`}
              placeholder="Your name"
              value={form.fullName}
              onChange={handleChange}
              autoComplete="name"
              required
              aria-required="true"
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            />
            {errors.fullName && (
              <span id="fullName-error" className="form-error" role="alert">
                {errors.fullName}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="phone" className="form-label">
              Phone Number <span aria-label="required">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              className={`form-input ${errors.phone ? 'error' : ''}`}
              placeholder="+91 98300 00000"
              value={form.phone}
              onChange={handleChange}
              autoComplete="tel"
              required
              aria-required="true"
              aria-describedby={errors.phone ? 'phone-error' : undefined}
            />
            {errors.phone && (
              <span id="phone-error" className="form-error" role="alert">
                {errors.phone}
              </span>
            )}
          </div>
        </div>

        {/* Row 2: Email + Category */}
        <div className="enquiry-form__row">
          <div className="form-field">
            <label htmlFor="email" className="form-label">
              Email Address <span aria-label="required">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="name@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              required
              aria-required="true"
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <span id="email-error" className="form-error" role="alert">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="category" className="form-label">
              Enquiry Category <span aria-label="required">*</span>
            </label>
            <select
              id="category"
              name="category"
              className={`form-input form-select ${errors.category ? 'error' : ''}`}
              value={form.category}
              onChange={handleChange}
              required
              aria-required="true"
              aria-describedby={errors.category ? 'category-error' : undefined}
            >
              <option value="" disabled>Select type…</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {errors.category && (
              <span id="category-error" className="form-error" role="alert">
                {errors.category}
              </span>
            )}
          </div>
        </div>

        {/* Message */}
        <div className="form-field">
          <label htmlFor="message" className="form-label">
            Additional Message <span className="enquiry-form__optional">(optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            className="form-input form-textarea"
            placeholder="Share anything that would help us understand what you are looking for."
            value={form.message}
            onChange={handleChange}
            rows={4}
          />
        </div>

        {/* API error message */}
        {status === 'error' && apiError && (
          <div className="enquiry-form__api-error" role="alert" aria-live="assertive">
            {apiError}
          </div>
        )}

        {/* Actions */}
        <div className="enquiry-form__actions">
          {/* Primary submit */}
          <button
            type="submit"
            className="btn-primary enquiry-form__submit"
            disabled={status === 'submitting'}
            aria-busy={status === 'submitting'}
          >
            {status === 'submitting' ? (
              <>
                <span className="enquiry-form__spinner" aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>Request a Conversation →</>
            )}
          </button>

          {/* WhatsApp secondary CTA */}
          <a
            href={buildWhatsAppUrl()}
            className="btn-outline enquiry-form__whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact via WhatsApp"
          >
            {/* WhatsApp icon */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp Advisor
          </a>
        </div>

        {/* Privacy note */}
        <p className="enquiry-form__privacy">
          Your details are shared only with your Ghosh Realtors advisor.
          We will never pass your information to third parties.
        </p>
      </form>
    </div>
  );
}
