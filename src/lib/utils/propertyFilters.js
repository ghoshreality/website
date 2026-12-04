/* =========================================================
   PROPERTY FILTERING & SORTING UTILITIES
   Purpose: Separates property discovery business logic
            from React presentation components.
========================================================= */

const CRORE = 10000000;

/**
 * Checks whether a property matches the selected price range bucket.
 *
 * @param {object} property
 * @param {string} priceRange
 * @returns {boolean}
 */
export function matchesPriceRange(property, priceRange) {
  if (!priceRange || priceRange === 'all') return true;

  const price = property.startingPrice;

  if (priceRange === 'request') {
    return price === null || price === undefined;
  }

  // Numeric range filters exclude properties without a numeric startingPrice
  if (typeof price !== 'number') return false;

  switch (priceRange) {
    case 'under-2':
      return price < 2 * CRORE;
    case '2-4':
      return price >= 2 * CRORE && price <= 4 * CRORE;
    case '4-7':
      return price > 4 * CRORE && price <= 7 * CRORE;
    case 'above-7':
      return price > 7 * CRORE;
    default:
      return true;
  }
}

/**
 * Filters and sorts a list of published properties.
 *
 * @param {Array}  properties
 * @param {object} filters - { location, configuration, priceRange, status }
 * @param {string} sortBy  - 'featured' | 'price-asc' | 'price-desc' | 'newest'
 * @returns {Array}
 */
export function filterAndSortProperties(properties, filters, sortBy = 'featured') {
  const { location, configuration, priceRange, status } = filters;

  const filtered = properties.filter((property) => {
    if (location && location !== 'all' && property.location !== location) {
      return false;
    }

    if (
      configuration &&
      configuration !== 'all' &&
      !(property.configurations || []).includes(configuration)
    ) {
      return false;
    }

    if (!matchesPriceRange(property, priceRange)) {
      return false;
    }

    if (status && status !== 'all' && property.status !== status) {
      return false;
    }

    return true;
  });

  // Sort without mutating the source array
  return [...filtered].sort((a, b) => {
    if (sortBy === 'price-asc') {
      const aPrice = typeof a.startingPrice === 'number' ? a.startingPrice : Infinity;
      const bPrice = typeof b.startingPrice === 'number' ? b.startingPrice : Infinity;
      return aPrice - bPrice;
    }

    if (sortBy === 'price-desc') {
      const aPrice = typeof a.startingPrice === 'number' ? a.startingPrice : -Infinity;
      const bPrice = typeof b.startingPrice === 'number' ? b.startingPrice : -Infinity;
      return bPrice - aPrice;
    }

    if (sortBy === 'newest') {
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    }

    // Default: 'featured' — featured items first, then newest
    if (Boolean(a.featured) !== Boolean(b.featured)) {
      return a.featured ? -1 : 1;
    }
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  });
}

/**
 * Resolves the display price string gracefully when priceLabel or
 * startingPrice is omitted.
 *
 * @param {object} property
 * @returns {string}
 */
export function formatPropertyPrice(property) {
  if (property.priceLabel) return property.priceLabel;
  if (typeof property.startingPrice === 'number') {
    const crores = property.startingPrice / CRORE;
    if (crores >= 1) {
      return `₹${crores.toFixed(2).replace(/\.00$/, '')} Cr onwards`;
    }
    const lakhs = Math.round(property.startingPrice / 100000);
    return `₹${lakhs} L onwards`;
  }
  return 'Price on Request';
}
