/* =========================================================
   COMPONENT: PropertySort
   Purpose: Displays dynamic matching property count and
            a clean editorial sort control.
========================================================= */

'use client';

import { SORT_OPTIONS } from '@/data/properties';

export default function PropertySort({
  resultCount,
  totalCount,
  sortBy,
  isLoading,
  onSortChange,
}) {
  const countLabel =
    resultCount === 1 ? 'property' : 'properties';

  return (
    <div className="property-controls">
      <p className="property-controls__count" aria-live="polite">
        {isLoading ? (
          'Updating selection…'
        ) : (
          <>
            Showing <strong>{resultCount}</strong> of {totalCount} {countLabel}
          </>
        )}
      </p>

      <div className="property-controls__sort">
        <label htmlFor="property-sort-select" className="property-controls__sort-label">
          Sort by
        </label>
        <select
          id="property-sort-select"
          className="property-controls__sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
