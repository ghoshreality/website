/* =========================================================
   COMPONENT: PropertyEnquirySection
   Purpose: Dedicated property conversion band reusing the
            existing EnquiryForm + /api/enquiry endpoint while
            preserving property name and slug context.
========================================================= */

'use client';

import EnquiryForm from '@/components/shared/EnquiryForm';
import { COMPANY } from '@/lib/constants/company';

export default function PropertyEnquirySection({ property, selectedCategory }) {
  return (
    <section
      id="property-enquiry"
      className="pd-section pd-section--alt pd-enquiry"
      aria-labelledby="pd-enquiry-heading"
    >
      <div className="container-editorial">
        <div className="pd-enquiry__layout">
          <div className="pd-enquiry__info">
            <span className="eyebrow">Private Advisory · {property.location || 'Kolkata'}</span>
            <h2 className="pd-enquiry__heading" id="pd-enquiry-heading">
              Arrange a private briefing for {property.name}.
            </h2>
            <p className="pd-enquiry__body">
              {property.clientReviewMode
                ? 'Speak directly with a Ghosh Realtors advisor to request verified project particulars, brochure materials, and current availability when confirmed.'
                : 'Speak directly with a Ghosh Realtors advisor to schedule a site visit, review verified floor plans, or confirm current unit availability and pricing.'}
            </p>

            <div className="pd-enquiry__meta">
              <div className="pd-enquiry__meta-row">
                <span className="pd-enquiry__meta-label">Advisory Desk</span>
                <span className="pd-enquiry__meta-value">+91 81588 02407</span>
              </div>
              <div className="pd-enquiry__meta-row">
                <span className="pd-enquiry__meta-label">Office Hours</span>
                <span className="pd-enquiry__meta-value">{COMPANY.hours}</span>
              </div>
            </div>
          </div>

          <div className="pd-enquiry__form-card">
            <EnquiryForm
              key={`${property.slug}-${selectedCategory}`}
              whatsapp="+91 81588 02407"
              defaultCategory={selectedCategory}
              heading={`Enquire about ${property.name}`}
              propertyContext={{
                id: property.id,
                name: property.name,
                slug: property.slug,
                location: property.location,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
