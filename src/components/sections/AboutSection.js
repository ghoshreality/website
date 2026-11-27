/* =========================================================
   SECTION 03: ABOUT
   Reference: T07
========================================================= */

"use client";

import Image from "next/image";

// const STATS = [
//   {
//     value: "1989",
//     label: "Rooted in Kolkata",
//     desc: "Year established — over three decades of property advisory.",
//   },
//   {
//     value: "12,500+",
//     label: "Client Relationships",
//     desc: "Families and investors guided to their right address.",
//   },
//   {
//     value: "22",
//     label: "Locations Served",
//     desc: "Neighbourhoods across Kolkata and West Bengal.",
//   },
// ];

export default function AboutSection() {
  return (
    <section
      className="about section-padding"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="container-editorial">
        {/* ── Two-column layout ─────────────────────────── */}
        <div className="about__layout">
          {/* Left column — editorial text */}
          <div className="about__text">
            <span className="eyebrow">An Independent Kolkata Perspective</span>

            <h2 className="about__heading" id="about-heading">
              A relationship built
              <br />
              around the right place.
            </h2>

            <p className="about__body">
              A property decision is about more than finding an address. It is
              about understanding people, their aspirations and the places they
              want to call their own.
            </p>

            <p className="about__body">
              Ghosh Realtors was founded on the belief that every client
              deserves thoughtful guidance grounded in honest local knowledge —
              not just a transaction.
            </p>

            <a
              href="#contact"
              className="text-cta about__cta"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Meet our advisors
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Right column — photograph (Local Asset from T07) */}
          <div className="about__image-wrap img-zoom-wrap reveal">
            <Image
              src="/images/about.jpg"
              alt="Modern interior — architectural dining space in Kolkata"
              fill
              className="about__image"
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>

        {/* ── Statistics band ───────────────────────────── */}
        {/* <div className="about__stats-wrap">
          <div className="separator" />
          <div
            className="about__stats"
            role="list"
            aria-label="Company statistics"
          >
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="about__stat reveal"
                style={{ transitionDelay: `${i * 100}ms` }}
                role="listitem"
              >
                <span className="about__stat-value">{stat.value}</span>
                <span className="about__stat-label">{stat.label}</span>
                <p className="about__stat-desc">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}
