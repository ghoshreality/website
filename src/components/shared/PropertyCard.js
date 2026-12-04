/* =========================================================
   COMPONENT: PropertyCard
   Reference: T00 / T06 (Ghosh Realtors editorial adaptation)
   Purpose: Renders a single property card with architectural
            photography, status badge, location, project name,
            optional developer, configurations, starting price,
            and an "Explore Property" action.

   Also exports PropertySkeletonCard for consistent loading
   states without layout shift.
========================================================= */

'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PropertyMediaPlaceholder from '@/components/properties/PropertyMediaPlaceholder';
import { formatPropertyPrice } from '@/lib/utils/propertyFilters';

export default function PropertyCard({ property }) {
  const imageSrc = property.thumbnail || property.featuredImage || null;
  const [imageFailed, setImageFailed] = useState(false);

  const configurationsText =
    Array.isArray(property.configurations) && property.configurations.length > 0
      ? property.configurations.join(' · ')
      : null;

  const priceDisplay =
    property.clientReviewMode && property.startingPrice == null && !property.priceLabel
      ? 'Pending verification'
      : formatPropertyPrice(property);
  const locationDisplay = [property.location, property.city].filter(Boolean).join(', ');

  return (
    <article className="property-card img-zoom-wrap">
      {/* ── Property Image Frame (4:3 Editorial Crop) ── */}
      <Link
        href={`/properties/${property.slug}`}
        className="property-card__media"
        aria-label={`Explore ${property.name}`}
      >
        {imageSrc && !imageFailed ? (
          <Image
            src={imageSrc}
            alt={`${property.name}${locationDisplay ? ` in ${locationDisplay}` : ''} — Ghosh Realtors`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="property-card__img"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <PropertyMediaPlaceholder
            label="Main Project Image"
            note={imageSrc ? 'Project image unavailable' : 'Official project image pending'}
            className="pd-media-placeholder--fill"
          />
        )}

        {/* Status badge — restrained editorial tag */}
        {property.status && (
          <span className="property-card__status">{property.status}</span>
        )}
      </Link>

      {/* ── Card Details ─────────────────────────────── */}
      <div className="property-card__body">
        {locationDisplay && (
          <p className="property-card__location">{locationDisplay}</p>
        )}

        <h2 className="property-card__title">
          <Link href={`/properties/${property.slug}`} className="property-card__title-link">
            {property.name}
          </Link>
        </h2>

        {/* Optional developer — omitted cleanly if unavailable */}
        {property.developer ? (
          <p className="property-card__developer">By {property.developer}</p>
        ) : !property.clientReviewMode ? (
          <p className="property-card__developer property-card__developer--muted">
            Private Advisory Residence
          </p>
        ) : null}

        {property.shortDescription && (
          <p className="property-card__desc">{property.shortDescription}</p>
        )}

        {/* Hairline separator */}
        <div className="property-card__sep" aria-hidden="true" />

        {/* Specifications & Price row */}
        <div className="property-card__meta">
          <div className="property-card__meta-item">
            <span className="property-card__meta-label">Configurations</span>
            <span className="property-card__meta-value">
              {configurationsText || (property.clientReviewMode ? 'Pending verification' : 'On Request')}
            </span>
          </div>

          <div className="property-card__meta-item property-card__meta-item--right">
            <span className="property-card__meta-label">Indicative Price</span>
            <span className="property-card__price">{priceDisplay}</span>
          </div>
        </div>

        {/* Action link */}
        <Link
          href={`/properties/${property.slug}`}
          className="property-card__cta"
        >
          <span>Explore Property</span>
          <span className="property-card__cta-arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

/**
 * Loading skeleton matching PropertyCard proportions (4:3 media + content rows).
 */
export function PropertySkeletonCard() {
  return (
    <div className="property-card property-card--skeleton" aria-hidden="true">
      <div className="property-card__media skeleton-shimmer" />
      <div className="property-card__body">
        <div className="skeleton-line skeleton-line--xs skeleton-shimmer" />
        <div className="skeleton-line skeleton-line--lg skeleton-shimmer" />
        <div className="skeleton-line skeleton-line--sm skeleton-shimmer" />
        <div className="skeleton-line skeleton-line--md skeleton-shimmer" />
        <div className="property-card__sep" />
        <div className="property-card__meta">
          <div className="skeleton-line skeleton-line--sm skeleton-shimmer" />
          <div className="skeleton-line skeleton-line--sm skeleton-shimmer" />
        </div>
        <div className="skeleton-line skeleton-line--xs skeleton-shimmer" />
      </div>
    </div>
  );
}
