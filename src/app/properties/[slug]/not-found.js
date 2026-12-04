/* =========================================================
   NOT FOUND VIEW: /properties/[slug]
   Purpose: Editorial not-found experience when a slug does
            not exist or the property is unpublished.
========================================================= */

import Link from 'next/link';
import Header from '@/components/layout/Header';
import FooterSection from '@/components/sections/FooterSection';

export default function PropertyNotFound() {
  return (
    <div className="properties-page">
      <Header />

      <main className="pd-not-found">
        <div className="container-editorial">
          <div className="pd-not-found__card">
            <span className="eyebrow">404 · Unavailable Residence</span>
            <h1 className="pd-not-found__heading">
              This property could not be found.
            </h1>
            <p className="pd-not-found__body">
              The residence you are looking for may no longer be active in our
              public collection, or the link may be incorrect. You can browse
              our current portfolio or speak directly with an advisor.
            </p>
            <div className="pd-not-found__actions">
              <Link href="/properties" className="btn-primary">
                Browse All Properties
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/#contact" className="btn-outline">
                Speak with an Advisor
              </Link>
            </div>
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
