"use client";

import { ArrowLeft } from "lucide-react";
import { m } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-cyan text-navy hover:bg-[#4fcdf5]",
  outline: "border border-white/25 text-white hover:border-cyan hover:bg-cyan/10",
  navy: "bg-navy text-white hover:bg-navy-2 focus-ink",
};

interface ButtonProps {
  children: ReactNode;
  variant?: keyof typeof variants;
  /** Renders a link when set, otherwise a button. */
  href?: string;
  type?: "button" | "submit";
  name?: string;
  value?: string;
  icon?: ReactNode;
  arrow?: boolean;
  external?: boolean;
  className?: string;
  onClick?: () => void;
}

export function Button({
  children, variant = "primary", href, type = "button", name, value, icon, arrow, external, className, onClick,
}: ButtonProps) {
  const classes = cn(
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-base font-semibold leading-snug transition-colors duration-200",
    variants[variant],
    className,
  );
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        // Points left in Arabic, right in English.
        <span className="shrink-0 transition-transform duration-300 group-hover:-translate-x-1 ltr:group-hover:translate-x-1">
          <ArrowLeft aria-hidden className="size-5 ltr:rotate-180" />
        </span>
      )}
    </>
  );
  const motionProps = { whileHover: { y: -2 }, whileTap: { scale: 0.97 } };

  return href ? (
    <m.a
      href={href}
      className={classes}
      onClick={onClick}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...motionProps}
    >
      {inner}
    </m.a>
  ) : (
    <m.button type={type} name={name} value={value} className={classes} onClick={onClick} {...motionProps}>
      {inner}
    </m.button>
  );
}
