/* =========================================================
   COMPONENT: PropertyGrid
   Purpose: Responsive 3 / 2 / 1 column property grid.
            Handles loading skeletons, empty state, and
            dynamic card rendering.
========================================================= */

'use client';

import PropertyCard, { PropertySkeletonCard } from '@/components/shared/PropertyCard';
import PropertyEmptyState from '@/components/shared/PropertyEmptyState';

export default function PropertyGrid({
  properties,
  isLoading,
  onResetFilters,
}) {
  if (isLoading) {
    return (
      <div className="property-grid" aria-busy="true" aria-label="Loading properties">
        {[1, 2, 3, 4, 5, 6].map((index) => (
          <PropertySkeletonCard key={index} />
        ))}
      </div>
    );
  }

  if (!properties || properties.length === 0) {
    return <PropertyEmptyState onResetFilters={onResetFilters} />;
  }

  return (
    <div className="property-grid" role="list" aria-label="Property listings">
      {properties.map((property) => (
        <div key={property.id} role="listitem" className="property-grid__item">
          <PropertyCard property={property} />
        </div>
      ))}
    </div>
  );
}
