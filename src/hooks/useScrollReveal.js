/* =========================================================
   HOOK: useScrollReveal
   Purpose: Applies a '.visible' class to elements with the
            '.reveal' class when they enter the viewport,
            triggering the CSS reveal animation defined in
            globals.css.
   
   Usage:
     useScrollReveal() — call once in a parent component.
     Elements with className="reveal" animate automatically.
   
   Implementation:
   - Single shared IntersectionObserver per component tree
   - Elements observed once; disconnected after becoming visible
   - Respects prefers-reduced-motion via CSS
========================================================= */

'use client';

import { useEffect } from 'react';

/**
 * useScrollReveal
 *
 * Observes all elements with the `.reveal` class and toggles
 * `.visible` on them when they enter the viewport.
 *
 * @param {string} [selector='.reveal'] - CSS selector for target elements
 * @param {number} [threshold=0.15]     - Intersection threshold (0–1)
 */
export default function useScrollReveal(selector = '.reveal', threshold = 0.15) {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Stop observing once revealed — no need to toggle back
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [selector, threshold]);
}
