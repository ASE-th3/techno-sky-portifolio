import type { ReactNode } from "react";
import { fontVariables } from "@/lib/fonts";
import { dirOf } from "@/lib/utils";
import type { Locale } from "@/types";

/** The <html> document shared by the Arabic and English root layouts. */
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} dir={dirOf(locale)} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
