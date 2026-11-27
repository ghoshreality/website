/* =========================================================
   SECTION 04: SERVICES
   Reference: T03, interpreted through T00
========================================================= */

"use client";

import Image from "next/image";

const SERVICES = [
  {
    number: "01",
    title: "Residential Properties",
    desc: "Carefully selected homes across Kolkata's most sought-after neighbourhoods, matched to your requirements and lifestyle.",
    image: "/images/lenox.jpg",
    imageAlt: "Elegant residential living space",
  },
  {
    number: "02",
    title: "Commercial Properties",
    desc: "Office spaces, retail units and commercial premises in strategic Kolkata locations for businesses of every scale.",
    image: "/images/commercial.jpg",
    imageAlt: "Modern commercial office interior",
  },
  {
    number: "03",
    title: "Buying & Selling",
    desc: "End-to-end guidance through every stage of property acquisition and sale, with transparent advice at every step.",
    image: "/images/buying.jpg",
    imageAlt: "Property handover advisory",
  },
  {
    number: "04",
    title: "Rental & Leasing",
    desc: "Residential and commercial rental advisory, connecting tenants and landlords with the right terms and the right property.",
    image: "/images/rent.jpg",
    imageAlt: "Contemporary apartment living area",
  },
  {
    number: "05",
    title: "Property Investment",
    desc: "Identifying value across Kolkata's evolving property landscape, with objective guidance for long-term investment decisions.",
    image: "/images/development.jpg",
    imageAlt: "High-value property investment",
  },
  {
    number: "06",
    title: "Property Consultation",
    desc: "Personalised advisory sessions for clients seeking an independent perspective before making a property commitment.",
    image: "/images/consult.jpg",
    imageAlt: "Private advisory consultation meeting",
  },
];

export default function ServicesSection() {
  return (
    <section
      className="services section-padding"
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="container-editorial">
        <div className="services__header">
          <span className="eyebrow">What We Do</span>
          <div className="services__header-right">
            <h2 className="services__heading" id="services-heading">
              Services designed around you.
            </h2>
            <p className="services__intro">
              Every property journey is different. Our services adapt to the
              individual — whether you are buying your first home, expanding a
              portfolio, or seeking a commercial space.
            </p>
          </div>
        </div>

        <div className="services__grid" role="list">
          {SERVICES.map((service, i) => (
            <article
              key={service.number}
              className="service-card reveal img-zoom-wrap"
              style={{ transitionDelay: `${(i % 3) * 80}ms` }}
              role="listitem"
            >
              <div className="service-card__img-wrap">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                />
                <span className="service-card__number" aria-hidden="true">
                  {service.number}
                </span>
              </div>

              <div className="service-card__body">
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.desc}</p>

                <a
                  href="#contact"
                  className="service-card__cta"
                  aria-label={`Enquire about ${service.title}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 10h12M11 5l5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
