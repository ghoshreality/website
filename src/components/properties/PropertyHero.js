/* =========================================================
   COMPONENT: PropertyHero
   Purpose: Information-rich project hero section:
            - Left: PropertyGallery + Schedule Site Visit & Brochure CTAs
            - Right: Developer, title, price, description,
                     key specifications, and project highlights.
            Hides unavailable fields and labels review-mode unknowns.
========================================================= */

'use client';

import PropertyGallery from '@/components/properties/PropertyGallery';
import { formatPropertyPrice } from '@/lib/utils/propertyFilters';

export default function PropertyHero({ property, onScheduleVisit }) {
  const priceDisplay =
    property.clientReviewMode && property.startingPrice == null && !property.priceLabel
      ? 'Pending verification'
      : formatPropertyPrice(property);
  const location = property.location || property.city;
  const locationDisplay =
    location && property.city && property.city !== location
      ? `${location}, ${property.city}`
      : location;
  const configurationsDisplay =
    Array.isArray(property.configurations) && property.configurations.length > 0
      ? property.configurations.join(' · ')
      : null;

  // Build key specifications array, omitting unavailable fields
  const keySpecs = [
    locationDisplay ? { label: 'Location', value: locationDisplay } : null,
    configurationsDisplay ? { label: 'Configurations', value: configurationsDisplay } : null,
    property.landArea ? { label: 'Land Area', value: property.landArea } : null,
    property.numberOfTowers ? { label: 'Towers', value: property.numberOfTowers } : null,
    property.numberOfUnits ? { label: 'Total Units', value: property.numberOfUnits } : null,
    property.builtUpArea ? { label: 'Built-Up Area', value: property.builtUpArea } : null,
  ].filter(Boolean);

  return (
    <section className="pd-hero" aria-labelledby="property-hero-title">
      <div className="pd-hero__grid">
        {/* ── Left Column: Media Gallery & Primary CTA ───── */}
        <div className="pd-hero__left">
          <PropertyGallery property={property} />

          <div className="pd-hero__media-actions">
            <button
              type="button"
              className="btn-primary pd-hero__visit-btn"
              onClick={() => onScheduleVisit('Schedule a site visit')}
            >
              Schedule a Site Visit
              <span aria-hidden="true">→</span>
            </button>

            {property.brochure ? (
              <a
                href={property.brochure}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Download Brochure
              </a>
            ) : (
              <button
                type="button"
                className="btn-outline"
                onClick={() => onScheduleVisit('Brochure / floor plan request')}
              >
                Request Brochure
              </button>
            )}
          </div>
        </div>

        {/* ── Right Column: Project Summary & Status ─────── */}
        <div className="pd-hero__right">
          {property.developer && (
            <p className="eyebrow">{property.developer}</p>
          )}

          <h1 className="pd-hero__title" id="property-hero-title">
            {property.name}
          </h1>

          {/* Price Block */}
          <div className="pd-hero__price-block">
            <span className="pd-hero__price-label">Indicative Pricing</span>
            <p className="pd-hero__price">{priceDisplay}</p>
          </div>

          {property.shortDescription && (
            <p className="pd-hero__desc">{property.shortDescription}</p>
          )}

          {/* Pending brochure / sample disclosure */}
          {(property.pendingBrochure || property.clientReviewMode) && (
            <p className="pd-hero__notice">
              Official project particulars and brochure materials are pending source verification.
            </p>
          )}

          {(property.highlights?.length > 0 || property.clientReviewMode) && (
            <div className="pd-hero__highlights">
              <span className="pd-hero__spec-label">Project Highlights</span>
              {property.highlights?.length > 0 ? (
                <ul>
                  {property.highlights.slice(0, 3).map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              ) : (
                <p>Highlights pending brochure extraction.</p>
              )}
            </div>
          )}

          {/* Key Specifications Grid */}
          {keySpecs.length > 0 && (
            <div className="pd-hero__specs" aria-label="Key project specifications">
              {keySpecs.map((spec) => (
                <div key={spec.label} className="pd-hero__spec-item">
                  <span className="pd-hero__spec-label">{spec.label}</span>
                  <span className="pd-hero__spec-value">{spec.value}</span>
                </div>
              ))}
            </div>
          )}

          {/* Secondary Enquiry Trigger */}
          <div className="pd-hero__footer-cta">
            <button
              type="button"
              className="text-cta"
              onClick={() => onScheduleVisit('Buying a property')}
            >
              Enquire Now for {property.name}
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
