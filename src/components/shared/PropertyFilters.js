/* =========================================================
   COMPONENT: PropertyFilters
   Reference: T00 Explore Bar language
   Purpose: Clean, uncluttered discovery filter bar with
            4 core controls (Location, Configuration,
            Price Range, Status) and an optional Reset link.
========================================================= */

'use client';

import { PRICE_RANGES } from '@/data/properties';

export default function PropertyFilters({
  filters,
  locations,
  configurations,
  statuses,
  hasActiveFilters,
  onFilterChange,
  onResetFilters,
}) {
  return (
    <div className="property-filters" role="region" aria-label="Property discovery filters">
      <div className="property-filters__bar">
        {/* 1. Location */}
        <div className="property-filters__field">
          <label htmlFor="filter-location" className="property-filters__label">
            Location
          </label>
          <select
            id="filter-location"
            className="property-filters__select"
            value={filters.location}
            onChange={(e) => onFilterChange('location', e.target.value)}
          >
            <option value="all">All Kolkata</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* 2. Configuration */}
        <div className="property-filters__field">
          <label htmlFor="filter-configuration" className="property-filters__label">
            Configuration
          </label>
          <select
            id="filter-configuration"
            className="property-filters__select"
            value={filters.configuration}
            onChange={(e) => onFilterChange('configuration', e.target.value)}
          >
            <option value="all">Any Configuration</option>
            {configurations.map((config) => (
              <option key={config} value={config}>
                {config}
              </option>
            ))}
          </select>
        </div>

        {/* 3. Price Range */}
        <div className="property-filters__field">
          <label htmlFor="filter-price" className="property-filters__label">
            Price Range
          </label>
          <select
            id="filter-price"
            className="property-filters__select"
            value={filters.priceRange}
            onChange={(e) => onFilterChange('priceRange', e.target.value)}
          >
            {PRICE_RANGES.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        {/* 4. Property Status */}
        <div className="property-filters__field property-filters__field--last">
          <label htmlFor="filter-status" className="property-filters__label">
            Status
          </label>
          <select
            id="filter-status"
            className="property-filters__select"
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value)}
          >
            <option value="all">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Clear action inside bar when filters are active */}
        {hasActiveFilters && (
          <button
            type="button"
            className="property-filters__reset"
            onClick={onResetFilters}
            aria-label="Clear all property filters"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
