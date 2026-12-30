"use client";

import { useRef, type ReactNode } from "react";
import { animateWhenNear, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "dl";
  /** up: fade the block. stagger: fade each direct child. image: unmask, then drift slightly on scroll. */
  variant?: "up" | "stagger" | "image";
}

export function Reveal({ children, className, as: Tag = "div", variant = "up" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    return animateWhenNear(el, () => {
      if (variant === "image") {
        gsap.from(el, {
          clipPath: "inset(100% 0% 0% 0% round 24px)",
          duration: 1.2,
          ease: "power4.inOut",
          // The clipped box keeps its layout size, so the parent is a safe trigger.
          scrollTrigger: { trigger: el.parentElement, start: "top 75%", once: true },
        });
        gsap.fromTo(
          el.querySelector("img"),
          { yPercent: -5, scale: 1.12 },
          {
            yPercent: 5,
            scale: 1.12,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        return;
      }
      const targets = variant === "stagger" ? Array.from(el.children) : [el];
      gsap.set(targets, { autoAlpha: 0, y: 28 });
      ScrollTrigger.batch(targets, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.09, clearProps: "transform", overwrite: true }),
      });
    });
  }, []);

  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
