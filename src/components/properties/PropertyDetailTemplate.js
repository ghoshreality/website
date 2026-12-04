/* =========================================================
   COMPONENT: PropertyDetailTemplate
   Purpose: Single reusable page template rendered for every
            published property on /properties/[slug].
            Dynamically computes visible sections from property
            data, with labelled placeholders in client-review mode.
========================================================= */

'use client';

import { useState, useMemo } from 'react';
import Header from '@/components/layout/Header';
import FooterSection from '@/components/sections/FooterSection';
import PropertyBreadcrumbs from '@/components/properties/PropertyBreadcrumbs';
import PropertyHero from '@/components/properties/PropertyHero';
import PropertyNavigation from '@/components/properties/PropertyNavigation';
import PropertyOverview from '@/components/properties/PropertyOverview';
import PropertyStatus from '@/components/properties/PropertyStatus';
import PropertyVisualShowcase from '@/components/properties/PropertyVisualShowcase';
import AmenitiesGallery from '@/components/properties/AmenitiesGallery';
import AmenitiesList from '@/components/properties/AmenitiesList';
import FloorPlans from '@/components/properties/FloorPlans';
import Specifications from '@/components/properties/Specifications';
import PropertyLocation from '@/components/properties/PropertyLocation';
import RelatedProjects from '@/components/properties/RelatedProjects';
import PropertyEnquirySection from '@/components/properties/PropertyEnquirySection';

export default function PropertyDetailTemplate({ property, relatedProperties }) {
  const [enquiryCategory, setEnquiryCategory] = useState('Buying a property');

  /**
   * Computes which navigation tabs should appear based on
   * available data for the current property.
   */
  const availableSections = useMemo(() => {
    const sections = [];

    const hasOverview =
      Boolean(property.fullDescription || property.description) ||
      (Array.isArray(property.highlights) && property.highlights.length > 0) ||
      Boolean(property.overviewImage) ||
      Boolean(
        property.landArea ||
          property.openArea ||
          property.numberOfTowers ||
          property.numberOfUnits ||
          property.clubhouseArea
      ) ||
      property.clientReviewMode;

    if (hasOverview) {
      sections.push({ id: 'overview', label: 'Overview' });
    }

    if (
      property.status ||
      property.possession ||
      property.towerDetails ||
      property.reraNumber ||
      property.reraRegistered === true ||
      property.registrationDetails ||
      property.clientReviewMode
    ) {
      sections.push({ id: 'status', label: 'Status & Legal' });
    }

    if (
      (Array.isArray(property.visualShowcase) && property.visualShowcase.length > 0) ||
      property.clientReviewMode
    ) {
      sections.push({ id: 'visual-showcase', label: 'Visuals' });
    }

    if (
      (Array.isArray(property.amenityImages) && property.amenityImages.length > 0) ||
      property.clientReviewMode
    ) {
      sections.push({ id: 'amenities-images', label: 'Amenities – Images' });
    }

    if (
      (Array.isArray(property.amenityCategories) &&
        property.amenityCategories.some((c) => Array.isArray(c?.items) && c.items.length > 0)) ||
      property.clientReviewMode
    ) {
      sections.push({ id: 'amenities-items', label: 'Amenities – Items' });
    }

    if (
      (Array.isArray(property.floorPlans) && property.floorPlans.length > 0) ||
      property.clientReviewMode
    ) {
      sections.push({ id: 'floor-plans', label: 'Floor Plans' });
    }

    if (
      (Array.isArray(property.specifications) &&
        property.specifications.some((s) => Array.isArray(s?.items) && s.items.length > 0)) ||
      property.clientReviewMode
    ) {
      sections.push({ id: 'specifications', label: 'Specifications' });
    }

    const hasLocationDetail =
      Boolean(property.address) ||
      Boolean(property.connectivity) ||
      (Array.isArray(property.nearbyPlaces) && property.nearbyPlaces.length > 0) ||
      Boolean(property.mapsUrl) ||
      Boolean(property.coordinates) ||
      property.clientReviewMode;

    if (hasLocationDetail) {
      sections.push({ id: 'location', label: 'Location' });
    }

    if (Array.isArray(relatedProperties) && relatedProperties.length > 0) {
      sections.push({ id: 'related-projects', label: 'Related Projects' });
    }

    sections.push({ id: 'property-enquiry', label: 'Enquire' });

    return sections;
  }, [property, relatedProperties]);

  function handleJumpToEnquiry(category) {
    if (category) {
      setEnquiryCategory(category);
    }
    const target = document.getElementById('property-enquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="properties-page">
      {/* Shared Site Header */}
      <Header />

      <main className="pd-main">
        {/* Breadcrumbs & Hero */}
        <div className="container-editorial pd-top-wrap">
          <PropertyBreadcrumbs property={property} />
          <PropertyHero
            property={property}
            onScheduleVisit={handleJumpToEnquiry}
          />
        </div>

        {/* Sticky Section Navigation Bar */}
        <PropertyNavigation sections={availableSections} />

        {/* Data-driven Optional Sections */}
        <PropertyOverview property={property} />
        <PropertyStatus property={property} />
        <PropertyVisualShowcase property={property} />
        <AmenitiesGallery property={property} />
        <AmenitiesList property={property} />
        <FloorPlans
          property={property}
          onRequestPlan={handleJumpToEnquiry}
        />
        <Specifications property={property} />
        <PropertyLocation property={property} />
        <RelatedProjects properties={relatedProperties} />

        {/* Contextual Enquiry Conversion Band */}
        <PropertyEnquirySection
          property={property}
          selectedCategory={enquiryCategory}
        />
      </main>

      {/* Shared Contact Banner & Footer */}
      <FooterSection />
    </div>
  );
}
