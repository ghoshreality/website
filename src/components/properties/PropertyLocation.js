'use client';

import PropertyMediaPlaceholder from '@/components/properties/PropertyMediaPlaceholder';

export default function PropertyLocation({ property }) {
  const nearby = Array.isArray(property.nearbyPlaces)
    ? property.nearbyPlaces.filter((place) => place?.name)
    : [];
  const hasDetail =
    Boolean(property.address) ||
    Boolean(property.connectivity) ||
    nearby.length > 0 ||
    Boolean(property.mapsUrl) ||
    Boolean(property.coordinates) ||
    property.clientReviewMode;

  if (!hasDetail) return null;

  const locality = property.location || property.city;
  const locationHeading = locality
    ? `${locality}${property.city && property.city !== locality ? `, ${property.city}` : ''}`
    : 'Location Overview';
  const mapHref =
    property.mapsUrl ||
    (property.coordinates?.lat && property.coordinates?.lng
      ? `https://maps.google.com/?q=${property.coordinates.lat},${property.coordinates.lng}`
      : null);

  return (
    <section
      id="location"
      className="pd-section pd-section--alt"
      aria-labelledby="pd-location-heading"
    >
      <div className="container-editorial">
        <div className="pd-location__layout">
          <div className="pd-location__info">
            <span className="eyebrow">Location & Neighbourhood</span>
            <h2 className="pd-section__heading" id="pd-location-heading">
              {locationHeading}
            </h2>

            {property.address ? (
              <div className="pd-location__block">
                <span className="pd-location__label">Address</span>
                <p className="pd-location__address">{property.address}</p>
              </div>
            ) : property.clientReviewMode ? (
              <div className="pd-location__block">
                <span className="pd-location__label">Project locality</span>
                <p className="pd-location__address">Exact address pending verification.</p>
              </div>
            ) : null}

            {property.connectivity ? (
              <div className="pd-location__block">
                <span className="pd-location__label">Connectivity</span>
                <p className="pd-location__connectivity">{property.connectivity}</p>
              </div>
            ) : property.clientReviewMode ? (
              <div className="pd-location__block">
                <span className="pd-location__label">Connectivity</span>
                <p className="pd-location__connectivity">
                  Connectivity information pending verified source material.
                </p>
              </div>
            ) : null}

            {mapHref ? (
              <a
                href={mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline pd-location__map-btn"
              >
                Open Location in Maps
                <span aria-hidden="true">↗</span>
              </a>
            ) : property.clientReviewMode ? (
              <div className="pd-location__map-placeholder">
                <PropertyMediaPlaceholder
                  label="Location Map"
                  note="Verified map data pending"
                  className="pd-media-placeholder--fill"
                />
              </div>
            ) : null}
          </div>

          {(nearby.length > 0 || property.clientReviewMode) && (
            <div className="pd-location__nearby">
              <h3 className="pd-location__nearby-title">Nearby Landmarks</h3>
              {nearby.length > 0 ? (
                <ul className="pd-location__nearby-list">
                  {nearby.map((place) => (
                    <li key={place.name} className="pd-location__nearby-item">
                      <span className="pd-location__nearby-name">{place.name}</span>
                      {place.type && (
                        <span className="pd-location__nearby-type">{place.type}</span>
                      )}
                      {place.distance && (
                        <span className="pd-location__nearby-dist">{place.distance}</span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="pd-location__connectivity">
                  Nearby landmarks and distances pending verification.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
