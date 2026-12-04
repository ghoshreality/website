/* =========================================================
   COMPONENT: AmenitiesList
   Purpose: Organised amenity categories with restrained gold
            editorial icons. Renders only verified categories
            and items present in property data.
========================================================= */

'use client';

function CategoryIcon({ icon }) {
  switch (icon) {
    case 'sports':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" strokeLinecap="round" />
        </svg>
      );
    case 'wellness':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10z" strokeLinejoin="round" />
        </svg>
      );
    case 'security':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" strokeLinejoin="round" />
          <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'community':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="1" />
          <path d="M9 12h6M12 9v6" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function AmenitiesList({ property }) {
  const verifiedCategories = Array.isArray(property.amenityCategories)
    ? property.amenityCategories.filter(
        (cat) => cat?.category && Array.isArray(cat.items) && cat.items.length > 0
      )
    : [];
  const categories = verifiedCategories.length > 0
    ? verifiedCategories
    : property.clientReviewMode
      ? [
          { category: 'Lifestyle', icon: 'lifestyle' },
          { category: 'Sports & Fitness', icon: 'sports' },
          { category: 'Security', icon: 'security' },
          { category: 'Community Facilities', icon: 'community' },
        ].map((category) => ({
          ...category,
          items: ['Details pending brochure verification'],
        }))
      : [];

  if (categories.length === 0) return null;

  return (
    <section
      id="amenities-items"
      className="pd-section"
      aria-labelledby="pd-amenities-list-heading"
    >
      <div className="container-editorial">
        <div className="pd-section__header">
          <span className="eyebrow">Amenities · Features</span>
          <h2 className="pd-section__heading" id="pd-amenities-list-heading">
            {property.clientReviewMode && verifiedCategories.length === 0
              ? 'Amenity categories pending verification.'
              : 'Curated conveniences & lifestyle facilities.'}
          </h2>
        </div>

        <div className="pd-amenities-grid">
          {categories.map((group) => (
            <div key={group.category} className="pd-amenity-cat">
              <div className="pd-amenity-cat__head">
                <span className="pd-amenity-cat__icon">
                  <CategoryIcon icon={group.icon} />
                </span>
                <h3 className="pd-amenity-cat__title">{group.category}</h3>
              </div>

              <ul className="pd-amenity-cat__list">
                {group.items.map((item) => (
                  <li key={item} className="pd-amenity-cat__item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
