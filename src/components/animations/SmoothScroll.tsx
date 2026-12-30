"use client";

import "lenis/dist/lenis.css";
import { ReactLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** Lenis driven by GSAP's ticker so scrolling and ScrollTrigger share one clock. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const ref = useRef<LenisRef>(null);

  useEffect(() => {
    const tick = (time: number) => ref.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const lenis = ref.current?.lenis;
    const off = lenis?.on("scroll", ScrollTrigger.update);
    // Late font swaps change section heights.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      gsap.ticker.remove(tick);
      off?.();
    };
  }, []);

  return (
    <ReactLenis root ref={ref} options={{ autoRaf: false, anchors: true, lerp: 0.12 }}>
      {children}
    </ReactLenis>
  );
}
