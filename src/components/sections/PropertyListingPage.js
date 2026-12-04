/* =========================================================
   SECTION: PropertyListingPage
   Reference: T00 / T06 (Ghosh Realtors editorial system)
   Purpose: Complete Property Discovery experience for /properties.
            Reuses Header & FooterSection and coordinates
            PropertyFilters, PropertySort, and PropertyGrid.
========================================================= */

'use client';

import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import Header from '@/components/layout/Header';
import FooterSection from '@/components/sections/FooterSection';
import PropertyFilters from '@/components/shared/PropertyFilters';
import PropertySort from '@/components/shared/PropertySort';
import PropertyGrid from '@/components/shared/PropertyGrid';
import {
  getPublishedProperties,
  getUniqueLocations,
  getUniqueConfigurations,
  getUniqueStatuses,
} from '@/data/properties';
import { filterAndSortProperties } from '@/lib/utils/propertyFilters';

const INITIAL_FILTERS = {
  location: 'all',
  configuration: 'all',
  priceRange: 'all',
  status: 'all',
};

export default function PropertyListingPage() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sortBy, setSortBy] = useState('featured');
  const [isLoading, setIsLoading] = useState(false);

  const filterTimerRef = useRef(null);

  // Pull published records from the central data source
  const publishedProperties = useMemo(() => getPublishedProperties(), []);

  // Derive filter dropdown options dynamically from published data
  const locations = useMemo(
    () => getUniqueLocations(publishedProperties),
    [publishedProperties]
  );
  const configurations = useMemo(
    () => getUniqueConfigurations(publishedProperties),
    [publishedProperties]
  );
  const statuses = useMemo(
    () => getUniqueStatuses(publishedProperties),
    [publishedProperties]
  );

  // Apply active filters and sort order
  const filteredProperties = useMemo(
    () => filterAndSortProperties(publishedProperties, filters, sortBy),
    [publishedProperties, filters, sortBy]
  );

  const hasActiveFilters = Object.values(filters).some((value) => value !== 'all');
  const containsReviewEntries = publishedProperties.some((p) => p.clientReviewMode);

  // Clean up pending skeleton transition timeout on unmount
  useEffect(() => {
    return () => {
      if (filterTimerRef.current) clearTimeout(filterTimerRef.current);
    };
  }, []);

  /**
   * Triggers a brief skeleton transition on discovery updates so
   * filter changes feel deliberate without blocking initial SSR render.
   */
  const triggerFilterTransition = useCallback(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    if (filterTimerRef.current) clearTimeout(filterTimerRef.current);
    setIsLoading(true);
    filterTimerRef.current = setTimeout(() => {
      setIsLoading(false);
    }, 180);
  }, []);

  function handleFilterChange(field, value) {
    setFilters((prev) => ({ ...prev, [field]: value }));
    triggerFilterTransition();
  }

  function handleSortChange(nextSort) {
    setSortBy(nextSort);
    triggerFilterTransition();
  }

  function handleResetFilters() {
    setFilters(INITIAL_FILTERS);
    setSortBy('featured');
    triggerFilterTransition();
  }

  return (
    <div className="properties-page">
      {/* Shared Site Navigation */}
      <Header />

      <main className="properties-main">
        {/* =========================================================
            A. PAGE INTRODUCTION
            Editorial heading, context, and portfolio notice
        ========================================================= */}
        <section className="properties-hero" aria-labelledby="properties-heading">
          <div className="container-editorial">
            <div className="properties-hero__inner">
              <span className="eyebrow">The Collection · Kolkata</span>
              <h1 className="properties-hero__heading" id="properties-heading">
                Discover Properties.
              </h1>
              <p className="properties-hero__intro">
                A considered selection of residential opportunities across Kolkata,
                guided by local insight, architectural merit, and independent advice.
              </p>

              {containsReviewEntries && (
                <p className="properties-hero__notice">
                  Client Review Preview — Some project particulars and visual assets are
                  pending verification from official source material.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* =========================================================
            B & C. PROPERTY DISCOVERY CONTROLS & LISTING GRID
        ========================================================= */}
        <section className="properties-catalogue" aria-label="Property catalogue">
          <div className="container-editorial">
            <PropertyFilters
              filters={filters}
              locations={locations}
              configurations={configurations}
              statuses={statuses}
              hasActiveFilters={hasActiveFilters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
            />

            <PropertySort
              resultCount={filteredProperties.length}
              totalCount={publishedProperties.length}
              sortBy={sortBy}
              isLoading={isLoading}
              onSortChange={handleSortChange}
            />

            <PropertyGrid
              properties={filteredProperties}
              isLoading={isLoading}
              onResetFilters={handleResetFilters}
            />
          </div>
        </section>
      </main>

      {/* Shared Contact Banner & Footer */}
      <FooterSection />
    </div>
  );
}
