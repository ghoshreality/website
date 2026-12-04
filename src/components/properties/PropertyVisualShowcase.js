'use client';

import { useState } from 'react';
import Image from 'next/image';
import PropertyMediaPlaceholder from '@/components/properties/PropertyMediaPlaceholder';

const REVIEW_PLACEHOLDERS = [
  'Exterior View',
  'Interior View',
  'Landscape View',
  'Project Aerial View',
];

export default function PropertyVisualShowcase({ property }) {
  const [failedImages, setFailedImages] = useState({});
  const images = Array.isArray(property.visualShowcase)
    ? property.visualShowcase.filter((item) => item?.src)
    : [];
  const placeholders = property.clientReviewMode && images.length === 0
    ? REVIEW_PLACEHOLDERS.map((title) => ({ title }))
    : [];
  const items = images.length > 0 ? images : placeholders;

  if (items.length === 0) return null;

  return (
    <section
      id="visual-showcase"
      className="pd-section pd-section--alt"
      aria-labelledby="pd-showcase-heading"
    >
      <div className="container-editorial">
        <div className="pd-section__header">
          <span className="eyebrow">Visual Showcase</span>
          <h2 className="pd-section__heading" id="pd-showcase-heading">
            A closer look at {property.name}.
          </h2>
        </div>

        <div className="pd-showcase-grid">
          {items.map((item, index) => (
            <figure className="pd-showcase-card" key={`${item.title}-${index}`}>
              <div className="pd-showcase-card__media">
                {item.src && !failedImages[index] ? (
                  <Image
                    src={item.src}
                    alt={item.alt || `${property.name} — ${item.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="pd-showcase-card__img"
                    loading="lazy"
                    onError={() => setFailedImages((current) => ({ ...current, [index]: true }))}
                  />
                ) : (
                  <PropertyMediaPlaceholder
                    label={item.title}
                    note={item.src ? 'Project image unavailable' : 'Official project image pending'}
                    className="pd-media-placeholder--fill"
                  />
                )}
              </div>
              <figcaption className="pd-showcase-card__caption">
                <span>{item.title}</span>
                {item.caption && <p>{item.caption}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
