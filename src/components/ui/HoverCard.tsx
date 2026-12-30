"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

export function HoverCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.article whileHover={{ y: -6 }} className={className}>
      {children}
    </m.article>
  );
}
