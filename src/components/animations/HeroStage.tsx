"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Runs the hero entrance and scroll-away over server-rendered markup. */
export function HeroStage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.set("[data-hero-text]", { visibility: "visible" });

        gsap
          .timeline()
          .from("[data-hero-photo]", { scale: 1.08, duration: 1.8, ease: "power2.out" }, 0)
          .from("h1 .word-inner", { yPercent: 130, duration: 1, stagger: 0.07 }, 0.1)
          .from("[data-hero-fade]", { autoAlpha: 0, y: 22, duration: 0.8, stagger: 0.1 }, 0.5)
          .from(".swoosh-draw", { strokeDashoffset: 1, duration: 1.5, ease: "power2.inOut" }, 0.4)
          .from(".swoosh-pixel", { scale: 0, transformOrigin: "50% 50%", duration: 0.45, stagger: 0.09, ease: "back.out(2)" }, 1.7)
          .from("[data-hero-chip]", { autoAlpha: 0, scale: 0.85, duration: 0.6, stagger: 0.12 }, 1.2);

        gsap.utils.toArray<HTMLElement>("[data-hero-float]").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 9 : -9, duration: 3 + i * 0.5, ease: "sine.inOut", yoyo: true, repeat: -1 });
        });

        gsap.to("[data-hero-visual]", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="home" className={className}>
      {children}
    </section>
  );
}
