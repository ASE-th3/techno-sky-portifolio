import type { Locale } from "@/types";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");
export const homePath = (locale: Locale) => (locale === "ar" ? "/" : "/en");
export const otherLocale = (locale: Locale): Locale => (locale === "ar" ? "en" : "ar");
