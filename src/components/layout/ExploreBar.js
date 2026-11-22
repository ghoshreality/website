/* =========================================================
   COMPONENT: ExploreBar
   Reference: T00
   Purpose: The horizontal search/filter bar docked at the
            bottom of the Hero section.
========================================================= */

'use client';

export const EXPLORE_COLUMNS = [
  { label: 'Neighbourhood',  value: 'All Kolkata'   },
  { label: 'Property Type',   value: 'Any property'  },
  { label: 'Maximum Budget',  value: 'Any budget'    },
  { label: 'Configuration',  value: 'Any size'      },
];

export default function ExploreBar({ className = '' }) {
  function handleExploreClick() {
    const target = document.querySelector('#presence') || document.querySelector('#contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div
      className={`explore-bar explore-bar--hero ${className}`}
      role="search"
      aria-label="Property discovery filter"
    >
      <div className="explore-bar__grid">
        {EXPLORE_COLUMNS.map((col) => (
          <div key={col.label} className="explore-bar__item" tabIndex={0}>
            <span className="explore-bar__label">{col.label}</span>
            <span className="explore-bar__value">{col.value}</span>
          </div>
        ))}

        {/* Explore Button */}
        <button
          type="button"
          className="explore-bar__btn"
          aria-label="Explore Kolkata properties"
          onClick={handleExploreClick}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          Explore
        </button>
      </div>
    </div>
  );
}
