/* =========================================================
   SECTION 02: GEOGRAPHICAL PRESENCE
   Reference: T02, adapted to T00
========================================================= */

"use client";

import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";

const KOLKATA_LOCALITIES = [
  {
    name: "New Town",
    desc: "Modern residential hub with planned infrastructure and wide boulevards.",
    img: "/images/newtown.jpg",
  },
  {
    name: "Rajarhat",
    desc: "Emerging township with strong investment potential and green corridors.",
    img: "/images/rajarhat.png",
  },
  {
    name: "Salt Lake",
    desc: "Established residential and commercial district with classic character.",
    img: "/images/saltlake.png",
  },
  {
    name: "Ballygunge",
    desc: "Premium south Kolkata address with heritage avenues and quiet luxury.",
    img: "/images/download (3).jpg",
  },
  {
    name: "Tollygunge",
    desc: "Well-connected neighbourhood with cultural roots and golf club estates.",
    img: "/images/tolly.webp",
  },
  {
    name: "EM Bypass",
    desc: "Strategic high-growth corridor with luxury high-rise developments.",
    img: "/images/embypass.webp",
  },
  // {
  //   name: "Behala",
  //   desc: "South Kolkata location experiencing renewed connectivity and demand.",
  //   img: "/images/prop-ballygunge.jpg",
  // },
];

const EXPANSION_AREAS = ["Howrah", "Durgapur", "Siliguri", "Asansol", "Haldia"];

export default function GeographicalPresence() {
  return (
    <section
      className="presence section-padding"
      id="presence"
      aria-labelledby="presence-heading"
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Our Presence"
          heading="Rooted in Kolkata.<br/>Growing Across Bengal."
          body="Beginning in Kolkata, with a vision to connect more people with
                property opportunities across West Bengal."
        />

        <div className="presence__kolkata" aria-label="Kolkata localities">
          <h3 className="presence__sub-heading">Kolkata</h3>

          <div className="presence__grid">
            {KOLKATA_LOCALITIES.map((loc, i) => (
              <article
                key={loc.name}
                className="presence__card reveal"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <span className="presence__card-number" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="presence__card-img img-zoom-wrap">
                  <Image
                    src={loc.img}
                    alt={`${loc.name}, Kolkata — Ghosh Realtors`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={{ objectFit: "cover" }}
                    loading="lazy"
                  />
                </div>

                <div className="presence__card-body">
                  <h4 className="presence__card-name">{loc.name}</h4>
                  <p className="presence__card-desc">{loc.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="presence__expansion reveal">
          <div className="separator presence__expansion-sep" />
          <div className="presence__expansion-inner">
            <div className="presence__expansion-left">
              <span className="eyebrow">Coming Next · West Bengal</span>
              <h3 className="presence__expansion-heading">
                A growing footprint across Bengal.
              </h3>
              <p className="presence__expansion-body">
                Our presence is deepening in Kolkata. As we grow, we plan to
                extend our advisory services to key districts across West
                Bengal, bringing the same standard of local knowledge and
                personal guidance to more communities.
              </p>
            </div>
            <div
              className="presence__expansion-right"
              aria-label="Planned expansion areas"
            >
              {EXPANSION_AREAS.map((area) => (
                <div key={area} className="presence__expansion-area">
                  <span
                    className="presence__expansion-dot"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                  <span className="presence__expansion-tag">Planned</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
