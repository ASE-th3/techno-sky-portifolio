import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
gsap.defaults({ ease: "power3.out" });

/** Every scroll or entrance animation runs only inside this media query. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * Sets up an element's scroll animation only once it is within a viewport of
 * being seen, so page load does not pay for every section. Returns the cleanup.
 */
export function animateWhenNear(el: Element, setup: () => void) {
  const mm = gsap.matchMedia();
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      mm.add(MOTION_OK, setup);
    },
    { rootMargin: "100% 0px" },
  );
  observer.observe(el);
  return () => {
    observer.disconnect();
    mm.revert();
  };
}

export { gsap, ScrollTrigger, useGSAP };
