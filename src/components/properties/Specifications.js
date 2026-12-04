/* =========================================================
   COMPONENT: Specifications
   Purpose: Renders structured technical & construction
            specifications grouped by category.
            Hidden when `specifications` is empty.
========================================================= */

'use client';

export default function Specifications({ property }) {
  const verifiedSpecs = Array.isArray(property.specifications)
    ? property.specifications.filter(
        (group) => group?.category && Array.isArray(group.items) && group.items.length > 0
      )
    : [];
  const specs = verifiedSpecs.length > 0
    ? verifiedSpecs
    : property.clientReviewMode
      ? [{
          category: 'Project Specifications',
          items: [
            'Total land area — Pending verification',
            'Built-up area — Pending verification',
            'Number of towers and floors — Pending verification',
            'Number of units — Pending verification',
            'Apartment configurations — Pending verification',
          ],
        }]
      : [];

  if (specs.length === 0) return null;

  return (
    <section
      id="specifications"
      className="pd-section"
      aria-labelledby="pd-specs-heading"
    >
      <div className="container-editorial">
        <div className="pd-section__header">
          <span className="eyebrow">Specifications</span>
          <h2 className="pd-section__heading" id="pd-specs-heading">
            {property.clientReviewMode && verifiedSpecs.length === 0
              ? 'Project specifications pending verification.'
              : 'Architectural materials & engineering.'}
          </h2>
        </div>

        <div className="pd-specs-grid">
          {specs.map((group, idx) => (
            <article key={group.category} className="pd-spec-card">
              <span className="pd-spec-card__num" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="pd-spec-card__title">{group.category}</h3>
              <ul className="pd-spec-card__list">
                {group.items.map((item) => (
                  <li key={item} className="pd-spec-card__item">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
