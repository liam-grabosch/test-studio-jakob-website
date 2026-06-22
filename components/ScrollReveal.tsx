"use client";

import { useEffect } from "react";

/**
 * Replaces the original site's GSAP + IntersectionObserver scroll setup.
 * - Reveals any element with [data-ani] or [data-fade] once it scrolls into view.
 * - Switches the navbar background to the brand colour while the white
 *   "Kundenstimmen / Unsere Arbeit" section is in view (matches the original).
 */
export function ScrollReveal() {
  useEffect(() => {
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-ani], [data-fade]"),
    );

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    // Navbar colour change over the white section.
    const navbar = document.querySelector<HTMLElement>("[data-navbar]");
    const whiteSection = document.querySelector<HTMLElement>(
      "[data-white-section]",
    );
    let sectionObserver: IntersectionObserver | undefined;
    if (navbar && whiteSection) {
      sectionObserver = new IntersectionObserver(
        ([entry]) => {
          navbar.style.backgroundColor = entry.isIntersecting
            ? "#0d0e14"
            : "transparent";
        },
        { rootMargin: "-50% 0px -50% 0px" },
      );
      sectionObserver.observe(whiteSection);
    }

    return () => {
      revealObserver.disconnect();
      sectionObserver?.disconnect();
    };
  }, []);

  return null;
}
