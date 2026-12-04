/* =========================================================
   COMPONENT: RelatedProjects
   Purpose: Displays other published properties from the
            central catalogue (src/data/properties.js),
            strictly excluding the current property.
            Reuses PropertyCard for complete visual consistency.
========================================================= */

'use client';

import Link from 'next/link';
import PropertyCard from '@/components/shared/PropertyCard';

export default function RelatedProjects({ properties }) {
  if (!properties || properties.length === 0) return null;

  return (
    <section
      id="related-projects"
      className="pd-section"
      aria-labelledby="pd-related-heading"
    >
      <div className="container-editorial">
        <div className="pd-section__header pd-section__header--split">
          <div>
            <span className="eyebrow">Explore More</span>
            <h2 className="pd-section__heading" id="pd-related-heading">
              Related Residences
            </h2>
          </div>

          <Link href="/properties" className="text-cta">
            View All Properties
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="property-grid">
          {properties.map((item) => (
            <div key={item.id} className="property-grid__item">
              <PropertyCard property={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
