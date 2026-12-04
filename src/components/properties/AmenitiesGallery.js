/* =========================================================
   COMPONENT: AmenitiesGallery
   Purpose: Renders verified amenity photographs in an
            editorial grid. Hidden when `amenityImages` is empty.
========================================================= */

'use client';

import { useState } from 'react';
import Image from 'next/image';
import PropertyMediaPlaceholder from '@/components/properties/PropertyMediaPlaceholder';

export default function AmenitiesGallery({ property }) {
  const [failedMap, setFailedMap] = useState({});
  const images = Array.isArray(property.amenityImages)
    ? property.amenityImages.filter((item) => item?.src)
    : [];
  const placeholders = property.clientReviewMode && images.length === 0
    ? ['Lifestyle Amenity', 'Sports & Fitness', 'Community Facility'].map((title) => ({
        title,
        caption: 'Amenity details pending brochure verification.',
      }))
    : [];
  const items = images.length > 0 ? images : placeholders;

  if (items.length === 0) return null;

  return (
    <section
      id="amenities-images"
      className="pd-section pd-section--alt"
      aria-labelledby="pd-amenities-gallery-heading"
    >
      <div className="container-editorial">
        <div className="pd-section__header">
          <span className="eyebrow">Amenities · Visuals</span>
          <h2 className="pd-section__heading" id="pd-amenities-gallery-heading">
            {property.clientReviewMode && images.length === 0
              ? 'Amenity imagery pending verification.'
              : 'Spaces shaped for everyday living.'}
          </h2>
        </div>

        <div className="pd-amenity-gallery">
          {items.map((item, idx) => {
            return (
              <figure key={`${item.title}-${idx}`} className="pd-amenity-gallery__card img-zoom-wrap">
                <div className="pd-amenity-gallery__media">
                  {item.src && !failedMap[idx] ? (
                    <Image
                      src={item.src}
                      alt={item.title || `${property.name} amenity ${idx + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="pd-amenity-gallery__img"
                      loading="lazy"
                      onError={() => setFailedMap((prev) => ({ ...prev, [idx]: true }))}
                    />
                  ) : (
                    <PropertyMediaPlaceholder
                      label={item.title || `Amenity ${idx + 1}`}
                      note={item.src ? 'Amenity image unavailable' : 'Verified amenity image pending'}
                      className="pd-media-placeholder--fill"
                    />
                  )}
                </div>
                {(item.title || item.caption) && (
                  <figcaption className="pd-amenity-gallery__caption">
                    {item.title && <h3 className="pd-amenity-gallery__title">{item.title}</h3>}
                    {item.caption && <p className="pd-amenity-gallery__desc">{item.caption}</p>}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
