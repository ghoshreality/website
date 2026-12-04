/* =========================================================
   COMPONENT: PropertyOverview
   Purpose: Renders project overview description, key highlights,
            lifestyle/architectural image, and verified project
            statistics. Automatically hides itself if no overview
            data is available.
========================================================= */

'use client';

import { useState } from 'react';
import Image from 'next/image';
import PropertyMediaPlaceholder from '@/components/properties/PropertyMediaPlaceholder';

export default function PropertyOverview({ property }) {
  const [imgFailed, setImgFailed] = useState(false);

  const description = property.fullDescription || property.description;
  const highlights = Array.isArray(property.highlights) ? property.highlights : [];
  const overviewImg = property.overviewImage;

  const stats = [
    property.landArea ? { label: 'Land Area', value: property.landArea } : null,
    property.openArea ? { label: 'Open Space', value: property.openArea } : null,
    property.numberOfTowers ? { label: 'Towers', value: property.numberOfTowers } : null,
    property.numberOfUnits ? { label: 'Residences', value: property.numberOfUnits } : null,
    property.clubhouseArea ? { label: 'Clubhouse', value: property.clubhouseArea } : null,
  ].filter(Boolean);

  const hasContent =
    Boolean(description) ||
    highlights.length > 0 ||
    Boolean(overviewImg) ||
    stats.length > 0 ||
    property.clientReviewMode;

  if (!hasContent) return null;

  return (
    <section
      id="overview"
      className="pd-section pd-overview"
      aria-labelledby="pd-overview-heading"
    >
      <div className="container-editorial">
        <div className={`pd-overview__layout ${!overviewImg && !property.clientReviewMode ? 'pd-overview__layout--single' : ''}`}>
          {/* Left Text + Highlights */}
          <div className="pd-overview__content">
            <span className="eyebrow">Project Overview</span>
            <h2 className="pd-section__heading" id="pd-overview-heading">
              About {property.name}
            </h2>

            {description ? (
              <p className="pd-overview__desc">{description}</p>
            ) : property.clientReviewMode ? (
              <p className="pd-overview__desc pd-overview__desc--pending">
                Project description pending brochure extraction.
              </p>
            ) : null}

            {(highlights.length > 0 || property.clientReviewMode) && (
              <div className="pd-overview__highlights">
                <h3 className="pd-overview__sub">Key Highlights</h3>
                {highlights.length > 0 ? (
                  <ul className="pd-overview__list">
                    {highlights.map((item, idx) => (
                      <li key={idx} className="pd-overview__list-item">
                        <span className="pd-overview__bullet" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="pd-overview__desc pd-overview__desc--pending">
                    Project highlights pending brochure extraction.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Right Architectural Image */}
          {(overviewImg || property.clientReviewMode) && (
            <div className="pd-overview__media img-zoom-wrap">
              {overviewImg && !imgFailed ? (
                <Image
                  src={overviewImg}
                  alt={`${property.name} — architectural perspective`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="pd-overview__img"
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <PropertyMediaPlaceholder
                  label="Project Concept"
                  note={overviewImg ? 'Project image unavailable' : 'Official project image pending'}
                  className="pd-media-placeholder--fill"
                />
              )}
            </div>
          )}
        </div>

        {/* Project Statistics Band */}
        {stats.length > 0 && (
          <div className="pd-overview__stats" role="list" aria-label="Project statistics">
            {stats.map((stat) => (
              <div key={stat.label} className="pd-overview__stat" role="listitem">
                <span className="pd-overview__stat-value">{stat.value}</span>
                <span className="pd-overview__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
