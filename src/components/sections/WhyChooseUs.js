/* =========================================================
   SECTION 05: WHY CHOOSE US
   Reference: T00, T07, T08 (new design)
   Purpose: Four differentiating values, presented with
            large understated numerals, serif titles and
            thin vertical separators.
   Layout: 4 horizontal columns (desktop), stacked (mobile)
========================================================= */

'use client';

import '@/styles/WhyChooseUs.css';

/* Differentiator definitions */
const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Deep Local Understanding',
    desc: "Knowledge of Kolkata's neighbourhoods, property landscape and evolving opportunities — built over years of active presence in the city.",
  },
  {
    number: '02',
    title: 'Personalised Guidance',
    desc: 'Understanding individual requirements instead of offering one-size-fits-all solutions. Every advisory engagement begins with listening.',
  },
  {
    number: '03',
    title: 'Transparent Approach',
    desc: 'Clear communication and honest guidance throughout the property journey. No hidden agendas, no unnecessary pressure.',
  },
  {
    number: '04',
    title: 'Relationships Beyond Transactions',
    desc: 'Building lasting relationships rather than treating property decisions as one-time interactions. Clients return — and refer.',
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="why section-padding"
      id="why-choose-us"
      aria-labelledby="why-heading"
    >
      <div className="container-editorial">

        {/* ── Section heading ───────────────────────────── */}
        <div className="why__header">
          <span className="eyebrow">The Ghosh Difference</span>
          <div className="why__header-right">
            <h2 className="why__heading" id="why-heading">
              The right guidance makes all the difference.
            </h2>
            <p className="why__intro">
              Property decisions deserve more than transactions. They deserve
              local understanding, thoughtful guidance and a relationship built
              around your needs.
            </p>
          </div>
        </div>

        {/* ── Differentiators grid ──────────────────────── */}
        <div className="why__grid" role="list">
          {DIFFERENTIATORS.map((item, i) => (
            <div
              key={item.number}
              className="why__card reveal"
              style={{ transitionDelay: `${i * 100}ms` }}
              role="listitem"
            >
              {/* Large understated numeral */}
              <span className="why__number" aria-hidden="true">
                {item.number}
              </span>

              {/* Thin top separator */}
              <div className="why__card-sep" aria-hidden="true" />

              {/* Title */}
              <h3 className="why__card-title">{item.title}</h3>

              {/* Description */}
              <p className="why__card-desc">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
    /* ── END SECTION 05: WHY CHOOSE US ─────────────────── */
  );
}
