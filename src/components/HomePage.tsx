import { MotionProvider } from "@/components/animations/MotionProvider";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Availability } from "@/components/sections/Availability";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { SupportContracts } from "@/components/sections/SupportContracts";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { content } from "@/data/content";
import { organizationJsonLd } from "@/lib/metadata";
import type { Locale } from "@/types";

export function HomePage({ locale }: { locale: Locale }) {
  const { a11y, nav } = content[locale];
  return (
    <SmoothScroll>
      <MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd(locale)) }}
        />
        <a
          href="#main"
          className="fixed start-4 top-3 z-[70] -translate-y-20 rounded-lg bg-cyan px-4 py-2 font-medium text-navy focus:translate-y-0"
        >
          {a11y.skip}
        </a>
        <Navbar locale={locale} labels={a11y} cta={nav.cta} />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero locale={locale} />
          <About locale={locale} />
          <Services locale={locale} />
          <SupportContracts locale={locale} />
          <WhyChooseUs locale={locale} />
          <Availability locale={locale} />
          <Contact locale={locale} />
        </main>
        <Footer locale={locale} />
      </MotionProvider>
    </SmoothScroll>
  );
}
