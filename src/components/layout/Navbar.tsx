"use client";

import { useLenis } from "lenis/react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { company } from "@/data/company";
import type { Content } from "@/data/content";
import { navigation } from "@/data/navigation";
import { cn, homePath, otherLocale } from "@/lib/utils";
import type { Locale } from "@/types";

interface NavbarProps {
  locale: Locale;
  labels: Content["a11y"];
  cta: string;
}

export function Navbar({ locale, labels, cta }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    navigation.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  // Runs before Lenis sees the same click, so menu links can scroll straight away.
  const close = useCallback(() => {
    lenis?.start();
    setOpen(false);
  }, [lenis]);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const background = document.querySelectorAll<HTMLElement>("main, footer");
    background.forEach((el) => (el.inert = true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 80rem)");
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      background.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open, lenis, close]);

  const target = otherLocale(locale);
  const languageLink = (
    <a
      href={active === "home" ? homePath(target) : `${homePath(target)}#${active}`}
      hrefLang={target}
      lang={target}
      aria-label={labels.switchLanguage}
      className="grid h-11 min-w-11 place-items-center rounded-xl px-3 font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
    >
      {target === "en" ? "EN" : "عربي"}
    </a>
  );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
          scrolled || open ? "border-line bg-navy/95" : "border-transparent bg-transparent",
        )}
      >
        <Container className="flex h-[4.75rem] items-center justify-between gap-4">
          <a href="#home" onClick={close} className="flex items-center gap-3 rounded-lg" aria-label={company.name.en}>
            <Image src="/images/brand/logo-mark.webp" alt="" width={694} height={407} sizes="80px" loading="eager" className="h-10 w-auto sm:h-11" />
            <span dir="ltr" className="whitespace-nowrap font-display text-sm font-semibold leading-tight sm:text-base">
              {company.name.en}
            </span>
          </a>

          <nav aria-label={labels.mainNav} className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {navigation.map(({ id, label }) => {
                const current = active === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={current ? "location" : undefined}
                      className={cn(
                        "relative block whitespace-nowrap px-3 py-2.5 font-medium transition-colors hover:text-white",
                        current ? "text-white" : "text-white/75",
                      )}
                    >
                      {label[locale]}
                      <m.span
                        aria-hidden
                        initial={false}
                        animate={{ scaleX: current ? 1 : 0 }}
                        className="absolute inset-x-3 bottom-1 h-0.5 origin-center bg-cyan"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-3">
            {languageLink}
            <div className="hidden sm:block">
              <Button href="#contact" onClick={close}>{cta}</Button>
            </div>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? labels.closeMenu : labels.openMenu}
              onClick={() => (open ? close() : setOpen(true))}
              className="grid size-11 place-items-center rounded-xl hover:bg-white/10 xl:hidden"
            >
              {open ? <X aria-hidden /> : <Menu aria-hidden />}
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            data-lenis-prevent
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 overflow-y-auto bg-navy pt-[4.75rem] xl:hidden"
          >
            <Container className="flex min-h-full flex-col justify-between gap-10 py-8">
              <nav aria-label={labels.mainNav}>
                <ul>
                  {navigation.map(({ id, label }, i) => (
                    <m.li
                      key={id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + i * 0.045, duration: 0.3 }}
                      className="border-b border-line"
                    >
                      <a
                        href={`#${id}`}
                        onClick={close}
                        className={cn("block py-4 font-display text-xl font-medium", active === id && "text-cyan")}
                      >
                        {label[locale]}
                      </a>
                    </m.li>
                  ))}
                </ul>
              </nav>
              <div className="grid gap-4">
                <Button href="#contact" onClick={close}>{cta}</Button>
                <a href={company.phone.href} dir="ltr" className="py-2 text-center text-lg text-muted">
                  {company.phone.display}
                </a>
              </div>
            </Container>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
