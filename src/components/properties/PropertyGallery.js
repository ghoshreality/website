/* =========================================================
   COMPONENT: PropertyGallery
   Purpose: Interactive image & media gallery for the Property
            Hero section. Supports multiple images, thumbnail
            strip, prev/next controls, image counter, optional
            video/virtual tour switcher, and graceful fallback.
========================================================= */

'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import PropertyMediaPlaceholder from '@/components/properties/PropertyMediaPlaceholder';

export default function PropertyGallery({ property }) {
  // Normalize gallery entries to objects with { src, alt, caption }
  const images = useMemo(() => {
    const rawGallery = Array.isArray(property.gallery) ? property.gallery : [];
    const normalized = rawGallery
      .map((item, idx) => {
        if (typeof item === 'string') {
          return {
            src: item,
            alt: `${property.name} — View ${idx + 1}`,
            caption: '',
          };
        }
        return item?.src
          ? {
              src: item.src,
              alt: item.alt || `${property.name} — View ${idx + 1}`,
              caption: item.caption || '',
            }
          : null;
      })
      .filter(Boolean);

    if (normalized.length > 0) return normalized;

    const primary = property.heroImage || property.featuredImage || property.thumbnail;
    return [{
      src: primary || null,
      alt: `${property.name} — Residence Overview`,
      label: 'Main Project Render',
      caption: '',
    }];
  }, [property]);

  const videos = useMemo(
    () => (Array.isArray(property.videos) ? property.videos.filter((v) => v?.url) : []),
    [property.videos]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [failedUrls, setFailedUrls] = useState({});
  const [activeMode, setActiveMode] = useState('photos'); // 'photos' | 'video'

  // Reset gallery index when property slug changes
  useEffect(() => {
    setActiveIndex(0);
    setFailedUrls({});
    setActiveMode('photos');
  }, [property.slug]);

  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const activeImage = images[safeIndex];
  const imageUnavailable = !activeImage.src || failedUrls[activeImage.src];

  function handlePrev() {
    setActiveMode('photos');
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }

  function handleNext() {
    setActiveMode('photos');
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }

  function handleKeyDown(e) {
    if (images.length <= 1) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  }

  return (
    <div
      className="pd-gallery"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label={`${property.name} media gallery`}
    >
      {/* ── Main Stage ─────────────────────────────────── */}
      <div className="pd-gallery__stage">
        {activeMode === 'video' && videos.length > 0 ? (
          <div className="pd-gallery__video-wrap">
            <iframe
              src={videos[0].url}
              title={videos[0].title || `${property.name} Virtual Tour`}
              className="pd-gallery__video"
              allowFullScreen
            />
          </div>
        ) : (
          <>
            {imageUnavailable ? (
              <PropertyMediaPlaceholder
                label={activeImage.label || 'Property Gallery Image'}
                note={activeImage.src ? 'Project image unavailable' : 'Official project image pending'}
                className="pd-media-placeholder--fill"
              />
            ) : (
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="pd-gallery__main-img"
                onError={() =>
                  setFailedUrls((prev) => ({ ...prev, [activeImage.src]: true }))
                }
              />
            )}

            {/* Status tag */}
            {property.status && (
              <span className="pd-gallery__badge">{property.status}</span>
            )}

            {/* Image counter */}
            <span className="pd-gallery__counter" aria-live="polite">
              {safeIndex + 1} / {images.length}
            </span>

            {/* Prev / Next arrows when multiple images exist */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="pd-gallery__nav pd-gallery__nav--prev"
                  onClick={handlePrev}
                  aria-label="Previous property image"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="pd-gallery__nav pd-gallery__nav--next"
                  onClick={handleNext}
                  aria-label="Next property image"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </>
            )}
          </>
        )}
      </div>

      {/* Caption & optional video toggle */}
      {(activeImage.caption || videos.length > 0) && (
        <div className="pd-gallery__bar">
          <p className="pd-gallery__caption">
            {activeMode === 'video'
              ? videos[0]?.title || 'Project Walkthrough'
              : activeImage.caption}
          </p>

          {videos.length > 0 && (
            <div className="pd-gallery__mode-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeMode === 'photos'}
                className={`pd-gallery__mode-btn ${activeMode === 'photos' ? 'active' : ''}`}
                onClick={() => setActiveMode('photos')}
              >
                Photographs ({images.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeMode === 'video'}
                className={`pd-gallery__mode-btn ${activeMode === 'video' ? 'active' : ''}`}
                onClick={() => setActiveMode('video')}
              >
                Tour / Video
              </button>
            </div>
          )}
        </div>
      )}

      {/* ── Thumbnail Navigation Strip ─────────────────── */}
      {images.length > 1 && (
        <div className="pd-gallery__thumbs" role="list" aria-label="Gallery thumbnails">
          {images.map((img, idx) => {
            const isSelected = activeMode === 'photos' && idx === safeIndex;
            return (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                role="listitem"
                onClick={() => {
                  setActiveMode('photos');
                  setActiveIndex(idx);
                }}
                className={`pd-gallery__thumb ${isSelected ? 'pd-gallery__thumb--active' : ''}`}
                aria-label={`View image ${idx + 1} of ${images.length}`}
                aria-pressed={isSelected}
              >
                {img.src && !failedUrls[img.src] ? (
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="120px"
                    className="pd-gallery__thumb-img"
                    onError={() =>
                      setFailedUrls((prev) => ({ ...prev, [img.src]: true }))
                    }
                  />
                ) : (
                  <PropertyMediaPlaceholder
                    label={`Gallery Image ${idx + 1}`}
                    note={img.src ? 'Project image unavailable' : 'Official project image pending'}
                    className="pd-media-placeholder--fill pd-media-placeholder--compact"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
