import type { LucideIcon } from "lucide-react";

export type Locale = "ar" | "en";
export type Localized = Record<Locale, string>;

export interface NavItem {
  id: string;
  label: Localized;
}

export interface ServiceImage {
  src: string;
  /** "cover" fills the card; "product" shows a cut-out object. */
  fit: "cover" | "product";
  position?: string;
}

export interface Service {
  id: string;
  icon: LucideIcon;
  title: Localized;
  description: Localized;
  wide?: boolean;
  /** Full row on tablets only, so the two-column grid has no gaps. */
  tabletWide?: boolean;
  image?: ServiceImage;
  /** Drawn network topology instead of a photo. */
  topology?: boolean;
}

export interface IconItem {
  icon: LucideIcon;
  title: Localized;
  text?: Localized;
}

export type ContactField = "name" | "email" | "subject" | "message";
