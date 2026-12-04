/* =========================================================
   COMPONENT: PropertyBreadcrumbs
   Purpose: Renders editorial breadcrumb trail:
            Home → Properties → Location → Property Name
========================================================= */

'use client';

import Link from 'next/link';

export default function PropertyBreadcrumbs({ property }) {
  return (
    <nav className="pd-breadcrumbs" aria-label="Breadcrumb">
      <ol className="pd-breadcrumbs__list">
        <li className="pd-breadcrumbs__item">
          <Link href="/" className="pd-breadcrumbs__link">
            Home
          </Link>
        </li>
        <li className="pd-breadcrumbs__sep" aria-hidden="true">/</li>

        <li className="pd-breadcrumbs__item">
          <Link href="/properties" className="pd-breadcrumbs__link">
            Properties
          </Link>
        </li>

        {property.location && (
          <>
            <li className="pd-breadcrumbs__sep" aria-hidden="true">/</li>
            <li className="pd-breadcrumbs__item">
              <Link href="/properties" className="pd-breadcrumbs__link">
                {property.location}
              </Link>
            </li>
          </>
        )}

        <li className="pd-breadcrumbs__sep" aria-hidden="true">/</li>
        <li className="pd-breadcrumbs__item pd-breadcrumbs__current" aria-current="page">
          {property.name}
        </li>
      </ol>
    </nav>
  );
}
