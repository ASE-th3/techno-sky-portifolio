import "./globals.css";
import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";

export const metadata: Metadata = { title: "404 | Techno Sky Solutions" };

export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" className={fontVariables}>
      <body className="grid min-h-svh place-items-center px-6 text-center">
        <main>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand/logo.webp" alt="Techno Sky Solutions" width={220} height={130} className="mx-auto" />
          <h1 className="mt-10 text-3xl font-semibold">هذه الصفحة غير موجودة</h1>
          <p lang="en" dir="ltr" className="mt-2 text-muted">This page does not exist.</p>
          <p className="mt-8 flex justify-center gap-6 text-cyan underline underline-offset-4">
            <a href="/">الصفحة الرئيسية</a>
            <a href="/en" lang="en">Home page</a>
          </p>
        </main>
      </body>
    </html>
  );
}
