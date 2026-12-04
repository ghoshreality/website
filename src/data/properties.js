/* =========================================================
   CENTRAL PROPERTY DATA SOURCE — Ghosh Realtors
   Purpose: Single source of truth for all property listings
            (/properties) and detail pages (/properties/[slug]).

   HOW TO ADD A NEW PROPERTY:
   1. Append a new property object to PROPERTIES below with a
      unique `id` and `slug`.
   2. Place images/brochure assets under `public/images/...` or
      `public/brochures/...`.
   3. Set `published: true` when ready to appear on `/properties`
      and `/properties/[slug]`. Set `published: false` to hide.
   4. Optional fields or arrays left as `null` / `[]` are omitted
      normally; `clientReviewMode: true` shows labelled placeholders.

   IMPORTANT CONTENT RULE:
   - Illustrative sample records (`isSample: true`) are retained
     for reference only and are excluded from public routes.
   - For `srijan-orizon`, no brochure PDF or project specification
     sheet was present in the repository at implementation time;
     unverified fields are intentionally left unavailable (`null`
     or `[]`) until the official brochure is supplied.
========================================================= */

/**
 * Central property catalogue.
 */
export const PROPERTIES = [
  /* ─────────────────────────────────────────────────────────
     FIRST PROPERTY: SRIJAN ORIZON
     Note: Brochure PDF / project materials were not supplied
     in the repository. The project name/slug were supplied for
     this implementation; all other details remain pending source
     verification so nothing is fabricated.
  ───────────────────────────────────────────────────────── */
  {
    id: 'srijan-orizon',
    slug: 'srijan-orizon',
    name: 'Srijan Orizon',
    developer: null,
    location: null,
    city: null,
    address: null, // Pending verified brochure address

    // Commercial
    startingPrice: null,
    priceLabel: null,
    configurations: [], // Pending verified unit configurations from brochure

    // Project Status
    status: null, // e.g., 'New Launch' | 'Under Construction' | 'Ready to Move'
    possession: null,
    towerDetails: null,
    reraRegistered: null, // boolean | null
    reraNumber: null,

    // Project Statistics
    landArea: null,
    openArea: null,
    numberOfTowers: null,
    numberOfUnits: null,
    clubhouseArea: null,
    builtUpArea: null,

    // Media
    thumbnail: null,
    heroImage: null,
    featuredImage: null,
    gallery: [],
    visualShowcase: [],
    videos: [],
    brochure: null, // Add '/brochures/srijan-orizon.pdf' once brochure PDF is placed in public/brochures/

    // Overview
    shortDescription: null,
    fullDescription: null,
    highlights: [],
    overviewImage: null,

    // Amenities
    amenityImages: [],
    amenityCategories: [],

    // Floor Plans
    floorPlans: [],

    // Specifications
    specifications: [],

    // Location
    coordinates: null,
    mapsUrl: null,
    connectivity: null,
    nearbyPlaces: [],

    // Related Projects
    relatedProjectSlugs: ['aizan-property'],

    // Publishing
    featured: true,
    published: true,
    isSample: false,
    clientReviewMode: true,
    pendingBrochure: true,
    createdAt: '2026-12-04',
  },

  {
    id: 'aizan-property',
    slug: 'aizan-property',
    name: 'Aizan Property',
    developer: null,
    location: null,
    city: null,
    address: null,
    startingPrice: null,
    priceLabel: null,
    configurations: [],
    status: null,
    possession: null,
    towerDetails: null,
    reraRegistered: null,
    reraNumber: null,
    landArea: null,
    openArea: null,
    numberOfTowers: null,
    numberOfUnits: null,
    clubhouseArea: null,
    builtUpArea: null,
    thumbnail: null,
    heroImage: null,
    featuredImage: null,
    gallery: [],
    visualShowcase: [],
    videos: [],
    brochure: null,
    shortDescription: null,
    fullDescription: null,
    highlights: [],
    overviewImage: null,
    amenityImages: [],
    amenityCategories: [],
    floorPlans: [],
    specifications: [],
    coordinates: null,
    mapsUrl: null,
    connectivity: null,
    nearbyPlaces: [],
    relatedProjectSlugs: ['srijan-orizon'],
    featured: false,
    published: true,
    isSample: false,
    clientReviewMode: true,
    pendingBrochure: true,
    createdAt: '2026-12-05',
  },

  /* ─────────────────────────────────────────────────────────
     ILLUSTRATIVE SAMPLE PORTFOLIO ENTRIES (`isSample: true`)
     Used to validate all template sections (gallery, sticky
     navigation, overview stats, amenities, floor plans, specs,
     location, related projects) until verified client projects
     are onboarded.
  ───────────────────────────────────────────────────────── */
  {
    id: 'prop-01',
    slug: 'ballygunge-heritage-residences',
    name: 'Ballygunge Heritage Residences',
    developer: 'Sample Advisory Portfolio',
    location: 'Ballygunge',
    city: 'Kolkata',
    address: 'Ballygunge Circular Road, Ballygunge, Kolkata 700019 (Illustrative)',

    startingPrice: 48500000,
    priceLabel: '₹4.85 Cr onwards',
    configurations: ['3 BHK', '4 BHK'],

    status: 'Ready to Move',
    possession: 'Immediate (Sample Entry)',
    towerDetails: '2 Boutique Residential Blocks · G+12',
    reraRegistered: null,
    reraNumber: null,

    landArea: '1.8 Acres (Sample)',
    openArea: '62% Landscaped Open Space (Sample)',
    numberOfTowers: '2 Towers',
    numberOfUnits: '48 Residences',
    clubhouseArea: '14,000 sq. ft.',
    builtUpArea: '2,240 – 3,180 sq. ft.',

    thumbnail: '/images/download (3).jpg',
    heroImage: '/images/download (3).jpg',
    featuredImage: '/images/download (3).jpg',
    gallery: [
      {
        src: '/images/download (3).jpg',
        alt: 'Ballygunge Heritage Residences — Living Salon',
        caption: 'Representative living space with warm timber accents',
      },
      {
        src: '/images/about.jpg',
        alt: 'Ballygunge Heritage Residences — Dining & Staircase',
        caption: 'Open-plan dining room with natural daylight',
      },
      {
        src: '/images/lenox.jpg',
        alt: 'Ballygunge Heritage Residences — Lounge Area',
        caption: 'Private lounge overlooking tree-lined avenue',
      },
    ],
    videos: [],
    brochure: null,

    shortDescription:
      'Low-density boutique apartments set along a quiet, tree-lined avenue in Ballygunge with generous natural light and private balconies.',
    fullDescription:
      'Conceived as an intimate residential address in south Kolkata, Ballygunge Heritage Residences pairs classic room proportions with restrained contemporary finishes. Two residences per floor ensure cross-ventilation, acoustic privacy, and quiet views across mature greenery.',
    highlights: [
      'Two residences per floor for enhanced privacy and cross-ventilation',
      'Double-height entrance lobby with dedicated concierge desk',
      'Private wrap-around balconies oriented toward morning light',
      'Dedicated covered parking and EV-ready bays',
    ],
    overviewImage: '/images/about.jpg',

    amenityImages: [
      {
        src: '/images/rent.jpg',
        title: 'Residents Lounge',
        caption: 'Private reading room and informal entertaining space',
      },
      {
        src: '/images/buying.jpg',
        title: 'Landscaped Courtyard',
        caption: 'Shaded seating pavilion along the perimeter',
      },
      {
        src: '/images/consult.jpg',
        title: 'Advisory & Concierge Desk',
        caption: 'Managed building reception and resident services',
      },
    ],
    amenityCategories: [
      {
        category: 'Health & Wellness',
        icon: 'wellness',
        items: ['Fitness Studio', 'Yoga & Meditation Deck', 'Reflexology Walkway'],
      },
      {
        category: 'Lifestyle & Community',
        icon: 'lifestyle',
        items: ['Private Residents Lounge', 'Multi-purpose Banquet Salon', 'Landscaped Terrace Garden'],
      },
      {
        category: 'Security & Convenience',
        icon: 'security',
        items: ['24/7 Manned Security', 'CCTV Perimeter Monitoring', 'Video Door Phone', 'Full Power Backup'],
      },
    ],

    floorPlans: [
      {
        configuration: '3 BHK Residence',
        area: '2,240 sq. ft. (SBA · Sample)',
        image: '/images/about.jpg',
        notes: '3 Bedrooms · Living & Dining · 2 Balconies · Utility',
      },
      {
        configuration: '4 BHK Residence',
        area: '3,180 sq. ft. (SBA · Sample)',
        image: '/images/download (3).jpg',
        notes: '4 Bedrooms · Family Lounge · Formal Dining · Staff Quarter',
      },
    ],

    specifications: [
      {
        category: 'Structure & Finishes',
        items: [
          'Earthquake-resistant RCC framed structure',
          'Natural stone / Italian marble flooring in living and dining areas',
          'Engineered wooden flooring in master bedroom',
        ],
      },
      {
        category: 'Doors, Windows & Electrical',
        items: [
          'Teakwood-framed main entrance door with biometric lock provision',
          'Anodised double-glazed aluminium windows',
          'Concealed copper wiring with modular switches and VRV AC provision',
        ],
      },
      {
        category: 'Kitchen & Bathrooms',
        items: [
          'Granite / quartz worktop with stainless steel sink and utility balcony',
          'Anti-skid ceramic tile flooring and premium sanitaryware fixtures',
        ],
      },
    ],

    coordinates: { lat: 22.528, lng: 88.365 },
    mapsUrl: 'https://maps.google.com/?q=Ballygunge+Kolkata',
    connectivity: 'Situated in South Kolkata with established access to Gariahat, Park Circus, and Park Street.',
    nearbyPlaces: [
      { name: 'Ballygunge Phari', type: 'Neighbourhood Hub' },
      { name: 'South Point School', type: 'Education' },
      { name: 'Quest Mall', type: 'Retail & Dining' },
    ],

    relatedProjectSlugs: ['alipore-court-residences', 'srijan-orizon', 'em-bypass-pavilion-towers'],

    featured: true,
    published: true,
    isSample: true,
    createdAt: '2026-10-15',
  },

  {
    id: 'prop-02',
    slug: 'alipore-court-residences',
    name: 'Alipore Court Residences',
    developer: 'Sample Advisory Portfolio',
    location: 'Alipore',
    city: 'Kolkata',
    address: 'Alipore Avenue, Alipore, Kolkata 700027 (Illustrative)',

    startingPrice: null,
    priceLabel: 'Price on Request',
    configurations: ['4 BHK', '5 BHK / Villa'],

    status: 'New Launch',
    possession: 'Advisory Schedule on Request',
    towerDetails: 'Single Iconic Tower · 18 Storeys',
    reraRegistered: null,
    reraNumber: null,

    landArea: '2.4 Acres (Sample)',
    openArea: '70% Open Greens',
    numberOfTowers: '1 Tower',
    numberOfUnits: '32 Sky Residences',
    clubhouseArea: '22,000 sq. ft.',
    builtUpArea: '3,650 – 5,100 sq. ft.',

    thumbnail: '/images/lenox.jpg',
    heroImage: '/images/lenox.jpg',
    featuredImage: '/images/lenox.jpg',
    gallery: [
      {
        src: '/images/lenox.jpg',
        alt: 'Alipore Court Residences — Exterior Facade',
        caption: 'Representative architectural elevation',
      },
      {
        src: '/images/hero.png',
        alt: 'Alipore Court Residences — Living Room',
        caption: 'Expansive living room with bespoke furnishings',
      },
    ],
    videos: [],
    brochure: null,

    shortDescription:
      'An understated private enclave in Alipore designed for multi-generational living, offering expansive floor plates and landscaped courtyards.',
    fullDescription:
      'Located in one of Kolkata’s most storied residential precincts, Alipore Court Residences is planned for families seeking quiet permanence, private lift lobbies, and extensive landscaped grounds.',
    highlights: [
      'Private lift foyer opening directly into each residence',
      'Expansive 11.5 ft clear floor-to-ceiling height',
      'Landscaped central lawn and shaded walkways',
    ],
    overviewImage: '/images/hero.png',

    amenityImages: [],
    amenityCategories: [
      {
        category: 'Sports & Recreation',
        icon: 'sports',
        items: ['Temperature-Controlled Pool', 'Indoor Squash Court', 'Walking Track'],
      },
      {
        category: 'Security',
        icon: 'security',
        items: ['Three-Tier Access Control', 'Visitor Management Desk', 'CCTV Surveillance'],
      },
    ],
    floorPlans: [],
    specifications: [],

    coordinates: { lat: 22.531, lng: 88.332 },
    mapsUrl: 'https://maps.google.com/?q=Alipore+Kolkata',
    connectivity: null,
    nearbyPlaces: [
      { name: 'National Library', type: 'Landmark' },
      { name: 'Woodlands Hospital', type: 'Healthcare' },
    ],

    relatedProjectSlugs: ['ballygunge-heritage-residences', 'srijan-orizon', 'tollygunge-greens-residences'],

    featured: true,
    published: true,
    isSample: true,
    createdAt: '2026-11-20',
  },

  {
    id: 'prop-03',
    slug: 'new-town-skyline-suites',
    name: 'New Town Skyline Suites',
    developer: 'Sample Advisory Portfolio',
    location: 'New Town',
    city: 'Kolkata',
    address: 'Action Area II, New Town, Kolkata 700156 (Illustrative)',

    startingPrice: 18500000,
    priceLabel: '₹1.85 Cr onwards',
    configurations: ['2 BHK', '3 BHK'],

    status: 'Under Construction',
    possession: 'December 2027 (Illustrative)',
    towerDetails: '3 Towers · G+24',
    reraRegistered: null,
    reraNumber: null,

    landArea: '4.1 Acres (Sample)',
    openArea: '68% Open Area',
    numberOfTowers: '3 Towers',
    numberOfUnits: '240 Units',
    clubhouseArea: '28,000 sq. ft.',
    builtUpArea: '1,340 – 1,920 sq. ft.',

    thumbnail: '/images/newtown.jpg',
    heroImage: '/images/newtown.jpg',
    featuredImage: '/images/newtown.jpg',
    gallery: [
      {
        src: '/images/newtown.jpg',
        alt: 'New Town Skyline Suites — View',
        caption: 'Planned residential towers in Action Area II',
      },
      {
        src: '/images/commercial.jpg',
        alt: 'New Town Skyline Suites — Clubhouse Workspace',
        caption: 'Co-working lounge inside residents clubhouse',
      },
    ],
    videos: [],
    brochure: null,

    shortDescription:
      'Contemporary high-rise residences in Action Area II with direct access to business hubs, wide boulevards, and curated wellness amenities.',
    fullDescription: null,
    highlights: [
      'Positioned close to New Town business & IT corridors',
      'Dedicated residents co-working lounge and library',
      'Rainwater harvesting and solar-lit common zones',
    ],
    overviewImage: '/images/commercial.jpg',

    amenityImages: [],
    amenityCategories: [
      {
        category: 'Community & Work',
        icon: 'community',
        items: ['Co-Working Lounge', 'Indoor Games Room', 'Children Play Zone'],
      },
      {
        category: 'Health & Wellness',
        icon: 'wellness',
        items: ['Gymnasium', 'Jogging Track', 'Swimming Pool'],
      },
    ],
    floorPlans: [],
    specifications: [],

    coordinates: { lat: 22.586, lng: 88.474 },
    mapsUrl: 'https://maps.google.com/?q=New+Town+Kolkata',
    connectivity: 'Direct boulevard access to Major Arterial Road and Biswa Bangla Sarani.',
    nearbyPlaces: [
      { name: 'Eco Park', type: 'Recreation' },
      { name: 'Axis Mall', type: 'Retail' },
    ],

    relatedProjectSlugs: ['rajarhat-courtyard-villas', 'salt-lake-sector-one-enclave', 'srijan-orizon'],

    featured: true,
    published: true,
    isSample: true,
    createdAt: '2026-11-05',
  },

  {
    id: 'prop-04',
    slug: 'em-bypass-pavilion-towers',
    name: 'EM Bypass Pavilion Towers',
    developer: 'Sample Advisory Portfolio',
    location: 'EM Bypass',
    city: 'Kolkata',
    address: 'Eastern Metropolitan Bypass, Kolkata 700105 (Illustrative)',

    startingPrice: 32500000,
    priceLabel: '₹3.25 Cr onwards',
    configurations: ['3 BHK', '4 BHK'],

    status: 'Ready to Move',
    possession: 'Immediate (Sample Entry)',
    towerDetails: '2 High-Rise Towers',
    reraRegistered: null,
    reraNumber: null,

    landArea: '3.2 Acres (Sample)',
    openArea: '65% Open Space',
    numberOfTowers: '2 Towers',
    numberOfUnits: '140 Units',
    clubhouseArea: '20,000 sq. ft.',
    builtUpArea: '2,050 – 2,890 sq. ft.',

    thumbnail: '/images/embypass.webp',
    heroImage: '/images/embypass.webp',
    featuredImage: '/images/embypass.webp',
    gallery: [
      {
        src: '/images/embypass.webp',
        alt: 'EM Bypass Pavilion Towers',
        caption: 'High-rise tower overlooking the EM Bypass corridor',
      },
    ],
    videos: [],
    brochure: null,

    shortDescription:
      'Elevated residences along the Eastern Metropolitan Bypass offering panoramic east-facing views, club facilities, and seamless city connectivity.',
    fullDescription: null,
    highlights: [],
    overviewImage: null,
    amenityImages: [],
    amenityCategories: [],
    floorPlans: [],
    specifications: [],
    coordinates: null,
    mapsUrl: 'https://maps.google.com/?q=EM+Bypass+Kolkata',
    connectivity: null,
    nearbyPlaces: [],
    relatedProjectSlugs: ['ballygunge-heritage-residences', 'salt-lake-sector-one-enclave'],

    featured: false,
    published: true,
    isSample: true,
    createdAt: '2026-09-28',
  },

  {
    id: 'prop-05',
    slug: 'salt-lake-sector-one-enclave',
    name: 'Salt Lake Sector I Enclave',
    developer: '', // Intentionally omitted to verify graceful handling of optional developer
    location: 'Salt Lake',
    city: 'Kolkata',
    address: 'Sector I, Bidhannagar, Kolkata 700064 (Illustrative)',

    startingPrice: 24000000,
    priceLabel: '₹2.40 Cr onwards',
    configurations: ['3 BHK'],

    status: 'Ready to Move',
    possession: null,
    towerDetails: null,
    reraRegistered: null,
    reraNumber: null,

    landArea: null,
    openArea: null,
    numberOfTowers: null,
    numberOfUnits: null,
    clubhouseArea: null,
    builtUpArea: '1,780 sq. ft.',

    thumbnail: '/images/saltlake.png',
    heroImage: '/images/saltlake.png',
    featuredImage: '/images/saltlake.png',
    gallery: [
      {
        src: '/images/saltlake.png',
        alt: 'Salt Lake Sector I Enclave',
        caption: 'Established residential block in Salt Lake Sector I',
      },
    ],
    videos: [],
    brochure: null,

    shortDescription:
      'A serene residential address in the established blocks of Salt Lake, within walking distance of parks, schools, and neighbourhood markets.',
    fullDescription: null,
    highlights: [],
    overviewImage: null,
    amenityImages: [],
    amenityCategories: [],
    floorPlans: [],
    specifications: [],
    coordinates: null,
    mapsUrl: null,
    connectivity: null,
    nearbyPlaces: [],
    relatedProjectSlugs: ['new-town-skyline-suites', 'srijan-orizon'],

    featured: false,
    published: true,
    isSample: true,
    createdAt: '2026-08-18',
  },

  {
    id: 'prop-06',
    slug: 'tollygunge-greens-residences',
    name: 'Tollygunge Greens Residences',
    developer: 'Sample Advisory Portfolio',
    location: 'Tollygunge',
    city: 'Kolkata',
    address: 'Deshapran Sasmal Road, Tollygunge, Kolkata 700033 (Illustrative)',

    startingPrice: 27500000,
    priceLabel: '₹2.75 Cr onwards',
    configurations: ['2 BHK', '3 BHK', '4 BHK'],

    status: 'Under Construction',
    possession: null,
    towerDetails: null,
    reraRegistered: null,
    reraNumber: null,

    landArea: null,
    openArea: null,
    numberOfTowers: null,
    numberOfUnits: null,
    clubhouseArea: null,
    builtUpArea: null,

    thumbnail: '/images/tolly.webp',
    heroImage: '/images/tolly.webp',
    featuredImage: '/images/tolly.webp',
    gallery: [
      {
        src: '/images/tolly.webp',
        alt: 'Tollygunge Greens Residences',
        caption: 'Overlooking south Kolkata greenery',
      },
    ],
    videos: [],
    brochure: null,

    shortDescription:
      'Overlooking lush fairways in south Kolkata, combining classic residential proportions with modern architectural detailing.',
    fullDescription: null,
    highlights: [],
    overviewImage: null,
    amenityImages: [],
    amenityCategories: [],
    floorPlans: [],
    specifications: [],
    coordinates: null,
    mapsUrl: null,
    connectivity: null,
    nearbyPlaces: [],
    relatedProjectSlugs: ['alipore-court-residences', 'ballygunge-heritage-residences'],

    featured: false,
    published: true,
    isSample: true,
    createdAt: '2026-11-12',
  },

  {
    id: 'prop-07',
    slug: 'rajarhat-courtyard-villas',
    name: 'Rajarhat Courtyard Homes',
    developer: 'Sample Advisory Portfolio',
    location: 'Rajarhat',
    city: 'Kolkata',
    address: 'Rajarhat Main Road, Kolkata 700135 (Illustrative)',

    startingPrice: 15500000,
    priceLabel: '₹1.55 Cr onwards',
    configurations: ['2 BHK', '3 BHK'],

    status: 'New Launch',
    possession: null,
    towerDetails: null,
    reraRegistered: null,
    reraNumber: null,

    landArea: null,
    openArea: null,
    numberOfTowers: null,
    numberOfUnits: null,
    clubhouseArea: null,
    builtUpArea: null,

    thumbnail: '/images/rajarhat.png',
    heroImage: '/images/rajarhat.png',
    featuredImage: '/images/rajarhat.png',
    gallery: [
      {
        src: '/images/rajarhat.png',
        alt: 'Rajarhat Courtyard Homes',
        caption: 'Low-rise residences framed by landscaped gardens',
      },
    ],
    videos: [],
    brochure: null,

    shortDescription:
      'Thoughtfully planned low-rise homes surrounded by green corridors in Rajarhat, suited for families seeking quiet space and long-term value.',
    fullDescription: null,
    highlights: [],
    overviewImage: null,
    amenityImages: [],
    amenityCategories: [],
    floorPlans: [],
    specifications: [],
    coordinates: null,
    mapsUrl: null,
    connectivity: null,
    nearbyPlaces: [],
    relatedProjectSlugs: ['new-town-skyline-suites', 'srijan-orizon'],

    featured: false,
    published: true,
    isSample: true,
    createdAt: '2026-11-28',
  },

  {
    id: 'prop-08',
    slug: 'unpublished-draft-residence',
    name: 'Unpublished Draft Residence',
    developer: 'Internal Draft',
    location: 'Behala',
    city: 'Kolkata',
    address: null,
    startingPrice: 12000000,
    priceLabel: '₹1.20 Cr onwards',
    configurations: ['2 BHK'],
    status: 'New Launch',
    thumbnail: '',
    heroImage: '',
    featuredImage: '',
    gallery: [],
    videos: [],
    shortDescription: 'Draft record kept unpublished to verify data-driven visibility control.',
    brochure: null,
    featured: false,
    published: false,
    isSample: true,
    createdAt: '2026-12-01',
  },
];

/* ── Filter & Sort Options ───────────────────────────────── */

export const PRICE_RANGES = [
  { value: 'all',     label: 'Any Budget' },
  { value: 'under-2', label: 'Under ₹2 Cr' },
  { value: '2-4',     label: '₹2 Cr – ₹4 Cr' },
  { value: '4-7',     label: '₹4 Cr – ₹7 Cr' },
  { value: 'above-7', label: 'Above ₹7 Cr' },
  { value: 'request', label: 'Price on Request' },
];

export const SORT_OPTIONS = [
  { value: 'featured',   label: 'Featured' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest',     label: 'Newest' },
];

/* ── Data Access Helpers ─────────────────────────────────── */

/**
 * Returns published, non-sample properties from the central catalogue.
 * @returns {Array}
 */
export function getPublishedProperties() {
  return PROPERTIES.filter(
    (property) => property.published !== false && property.isSample !== true
  );
}

/**
 * Finds a published property by its unique slug.
 * @param {string} slug
 * @returns {object|undefined}
 */
export function getPropertyBySlug(slug) {
  return getPublishedProperties().find((property) => property.slug === slug);
}

/**
 * Resolves related published properties for a given property,
 * strictly excluding the current property itself.
 *
 * @param {object} property
 * @param {number} [limit=3]
 * @returns {Array}
 */
export function getRelatedProperties(property, limit = 3) {
  const published = getPublishedProperties().filter((item) => item.slug !== property.slug);
  const preferredSlugs = Array.isArray(property.relatedProjectSlugs)
    ? property.relatedProjectSlugs
    : [];

  const preferred = preferredSlugs
    .map((slug) => published.find((item) => item.slug === slug))
    .filter(Boolean);

  // Fill remaining slots with other published properties if fewer than `limit` specified
  const remaining = published.filter(
    (item) => !preferred.some((chosen) => chosen.slug === item.slug)
  );

  return [...preferred, ...remaining].slice(0, limit);
}

/**
 * Derives unique sorted locations from published properties.
 * @param {Array} properties
 * @returns {string[]}
 */
export function getUniqueLocations(properties) {
  return Array.from(new Set(properties.map((p) => p.location).filter(Boolean))).sort();
}

/**
 * Derives unique configurations from published properties.
 * @param {Array} properties
 * @returns {string[]}
 */
export function getUniqueConfigurations(properties) {
  return Array.from(new Set(properties.flatMap((p) => p.configurations || [])));
}

/**
 * Derives unique statuses from published properties.
 * @param {Array} properties
 * @returns {string[]}
 */
export function getUniqueStatuses(properties) {
  return Array.from(new Set(properties.map((p) => p.status).filter(Boolean)));
}
