import "@/app/globals.css";
import type { ReactNode } from "react";
import { RootShell } from "@/components/layout/RootShell";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("en");

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
