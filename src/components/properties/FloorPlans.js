/* =========================================================
   COMPONENT: FloorPlans
   Purpose: Dedicated section for project floor plans.
            Supports configuration switching, area details,
            and click-to-enlarge preview modal with keyboard
            Escape closing. Hidden if `floorPlans` is empty.
========================================================= */

'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import PropertyMediaPlaceholder from '@/components/properties/PropertyMediaPlaceholder';

export default function FloorPlans({ property, onRequestPlan }) {
  const verifiedPlans = Array.isArray(property.floorPlans)
    ? property.floorPlans.filter((plan) => plan?.configuration || plan?.image)
    : [];
  const plans = verifiedPlans.length > 0
    ? verifiedPlans
    : property.clientReviewMode
      ? [{ configuration: 'Apartment Floor Plans', image: null }]
      : [];

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [failedMap, setFailedMap] = useState({});

  useEffect(() => {
    setSelectedIdx(0);
    setModalOpen(false);
    setFailedMap({});
  }, [property.slug]);

  // Close enlarged floor plan preview on Escape key
  useEffect(() => {
    if (!modalOpen) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') setModalOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  if (plans.length === 0) return null;

  const safeIdx = selectedIdx < plans.length ? selectedIdx : 0;
  const activePlan = plans[safeIdx];
  const resolvedImg = failedMap[safeIdx] ? null : activePlan.image || null;

  return (
    <section
      id="floor-plans"
      className="pd-section pd-section--alt"
      aria-labelledby="pd-floorplans-heading"
    >
      <div className="container-editorial">
        <div className="pd-section__header pd-section__header--split">
          <div>
            <span className="eyebrow">Floor Plans</span>
            <h2 className="pd-section__heading" id="pd-floorplans-heading">
              {property.clientReviewMode && verifiedPlans.length === 0
                ? 'Floor-plan details pending verification.'
                : 'Spatial layouts & unit dimensions.'}
            </h2>
          </div>

          {plans.length > 1 && (
            <div className="pd-floorplans__tabs" role="tablist" aria-label="Select configuration">
              {plans.map((plan, idx) => (
                <button
                  key={`${plan.configuration}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeIdx}
                  className={`pd-floorplans__tab ${idx === safeIdx ? 'pd-floorplans__tab--active' : ''}`}
                  onClick={() => setSelectedIdx(idx)}
                >
                  {plan.configuration || `Plan ${idx + 1}`}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Active Floor Plan Card */}
        <div className="pd-floorplans__viewer">
          <div className="pd-floorplans__media">
            {resolvedImg ? (
              <>
                <Image
                  src={resolvedImg}
                  alt={`${property.name} — ${activePlan.configuration || 'Floor Plan'}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="pd-floorplans__img"
                  loading="lazy"
                  onError={() => setFailedMap((prev) => ({ ...prev, [safeIdx]: true }))}
                />
                <button
                  type="button"
                  className="pd-floorplans__zoom-btn"
                  onClick={() => setModalOpen(true)}
                  aria-label="Enlarge floor plan preview"
                >
                  Enlarge Preview
                </button>
              </>
            ) : (
              <PropertyMediaPlaceholder
                label={activePlan.configuration || 'Floor Plan'}
                note="Verified floor-plan artwork pending"
                className="pd-media-placeholder--fill"
              />
            )}
          </div>

          <div className="pd-floorplans__details">
            <span className="pd-floorplans__label">Configuration</span>
            <h3 className="pd-floorplans__title">
              {activePlan.configuration || 'Residence Layout'}
            </h3>

            {activePlan.area ? (
              <div className="pd-floorplans__stat">
                <span className="pd-floorplans__label">Area</span>
                <p className="pd-floorplans__area">{activePlan.area}</p>
              </div>
            ) : property.clientReviewMode ? (
              <div className="pd-floorplans__stat">
                <span className="pd-floorplans__label">Area</span>
                <p className="pd-floorplans__area">Pending verification</p>
              </div>
            ) : null}

            {activePlan.notes && (
              <p className="pd-floorplans__notes">{activePlan.notes}</p>
            )}

            <div className="pd-floorplans__actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onRequestPlan('Brochure / floor plan request')}
              >
                Request Detailed Plan
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Enlarged Preview Modal */}
      {modalOpen && resolvedImg && (
        <div
          className="pd-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${activePlan.configuration || 'Floor plan'} enlarged view`}
          onClick={() => setModalOpen(false)}
        >
          <div className="pd-modal__content" onClick={(e) => e.stopPropagation()}>
            <div className="pd-modal__header">
              <div>
                <p className="pd-modal__title">
                  {property.name} · {activePlan.configuration}
                </p>
                {activePlan.area && (
                  <p className="pd-modal__subtitle">{activePlan.area}</p>
                )}
              </div>
              <button
                type="button"
                className="pd-modal__close"
                onClick={() => setModalOpen(false)}
                aria-label="Close floor plan preview"
              >
                Close ✕
              </button>
            </div>

            <div className="pd-modal__media">
              <Image
                src={resolvedImg}
                alt={`${property.name} — ${activePlan.configuration || 'Floor Plan'} enlarged`}
                fill
                sizes="90vw"
                className="pd-modal__img"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
