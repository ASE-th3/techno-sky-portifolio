import "@/app/globals.css";
import type { ReactNode } from "react";
import { RootShell } from "@/components/layout/RootShell";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("ar");

export default function ArabicLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="ar">{children}</RootShell>;
}
