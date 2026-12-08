"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Section blocks that fade up as they scroll into view on every page, on top of
// anything already marked with .reveal by hand. Grids get .reveal-grid so their
// cards come in one after another instead of as one block.
const AUTO_REVEAL = [
  ".sec-head",
  ".text-block",
  ".cta-band",
  ".faq-list",
];

const AUTO_REVEAL_GRID = [
  ".problem-grid",
  ".usecase-grid",
  ".industry-grid",
  ".industry-problem-grid",
  ".industry-solutions-grid",
  ".service-cards-grid",
  ".capability-grid",
  ".outcome-grid",
  ".proc-grid",
  ".think-grid",
  ".standfor-grid",
  ".cs-grid",
  ".blog-grid-full",
  ".home-cell-grid",
];

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Only tag blocks that start below the fold, so nothing the visitor can
    // already see disappears and fades back in after the page loads.
    if (!reduceMotion && "IntersectionObserver" in window) {
      const fold = window.innerHeight;
      const tag = (selector: string, extra?: string) => {
        document.querySelectorAll<HTMLElement>(`main ${selector}`).forEach((el) => {
          // Grids already marked .reveal by hand still get the card-by-card effect.
          if (el.classList.contains("reveal")) {
            if (extra && !el.classList.contains("in")) el.classList.add(extra);
            return;
          }
          if (el.parentElement?.closest(".reveal")) return;
          if (el.getBoundingClientRect().top < fold) return;
          el.classList.add("reveal");
          if (extra) el.classList.add(extra);
        });
      };
      AUTO_REVEAL.forEach((selector) => tag(selector));
      AUTO_REVEAL_GRID.forEach((selector) => tag(selector, "reveal-grid"));
    }

    const targets = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );

    targets.forEach((target) => {
      if (!target.classList.contains("in")) {
        observer.observe(target);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
