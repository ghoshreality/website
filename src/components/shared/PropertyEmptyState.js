/* =========================================================
   COMPONENT: PropertyEmptyState
   Purpose: Editorial empty state displayed when no properties
            match the active filter criteria. Offers both a
            quick filter reset and a direct advisory link.
========================================================= */

'use client';

import Link from 'next/link';

export default function PropertyEmptyState({ onResetFilters }) {
  return (
    <div className="property-empty" role="status" aria-live="polite">
      <div className="property-empty__icon" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
          <path d="M9 21V12h6v9" />
        </svg>
      </div>

      <span className="eyebrow">No Exact Match</span>
      <h2 className="property-empty__heading">
        No residences match your current selection.
      </h2>
      <p className="property-empty__body">
        Try widening your budget, neighbourhood, or configuration filters—or speak
        directly with our advisory desk for off-market and upcoming opportunities.
      </p>

      <div className="property-empty__actions">
        <button
          type="button"
          className="btn-primary"
          onClick={onResetFilters}
        >
          Reset All Filters
        </button>

        <Link href="/#contact" className="btn-outline">
          Request Private Advisory
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
