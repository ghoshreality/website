/* =========================================================
   COMPONENT: PropertyNavigation
   Purpose: Sticky section jump bar on desktop, horizontally
            scrollable on mobile. Dynamically renders only
            the sections present for the current property and
            tracks the active section via IntersectionObserver.
========================================================= */

'use client';

import { useState, useEffect } from 'react';

export default function PropertyNavigation({ sections }) {
  const [activeId, setActiveId] = useState(sections[0]?.id || '');

  useEffect(() => {
    if (!sections || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the topmost visible section
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        // Trigger when section enters the upper-middle band below the sticky bar
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  if (!sections || sections.length === 0) return null;

  function handleJump(e, id) {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      setActiveId(id);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <nav className="pd-secnav" aria-label="Property sections">
      <div className="container-editorial pd-secnav__inner">
        <ul className="pd-secnav__list" role="list">
          {sections.map((section) => {
            const isActive = activeId === section.id;
            return (
              <li key={section.id} className="pd-secnav__item">
                <a
                  href={`#${section.id}`}
                  className={`pd-secnav__link ${isActive ? 'pd-secnav__link--active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleJump(e, section.id)}
                >
                  {section.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
