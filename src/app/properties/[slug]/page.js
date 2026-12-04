/* =========================================================
   DYNAMIC ROUTE: /properties/[slug]
   Purpose: Single reusable template route for every published
            property in src/data/properties.js.
            Unpublished or unknown slugs render not-found.js.
========================================================= */

import { notFound } from 'next/navigation';
import PropertyDetailTemplate from '@/components/properties/PropertyDetailTemplate';
import {
  getPublishedProperties,
  getPropertyBySlug,
  getRelatedProperties,
} from '@/data/properties';

export function generateStaticParams() {
  return getPublishedProperties().map((property) => ({
    slug: property.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return {
      title: 'Property Not Found — Ghosh Realtors',
    };
  }

  return {
    title: `${property.name} — Ghosh Realtors`,
    description:
      property.shortDescription ||
      `Request verified project information for ${property.name} from Ghosh Realtors Private Property Advisory.`,
  };
}

export default async function PropertyDetailPage({ params }) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const relatedProperties = getRelatedProperties(property, 3);

  return (
    <PropertyDetailTemplate
      property={property}
      relatedProperties={relatedProperties}
    />
  );
}
