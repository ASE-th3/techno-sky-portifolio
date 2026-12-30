import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { company } from "@/data/company";
import { content } from "@/data/content";
import type { Locale } from "@/types";

export function About({ locale }: { locale: Locale }) {
  const t = content[locale].about;
  return (
    <section id="about" className="py-24 lg:py-36">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal variant="image" className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-[4/5]">
            <Image src="/images/about/network-switches.webp" alt={t.imageAlt} fill sizes="(min-width: 1024px) 500px, 100vw" className="object-cover" />
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <SectionHeading title={t.title} />
          <Reveal variant="stagger" className="mt-7 space-y-6">
            <p className="text-xl leading-[1.9] lg:text-2xl lg:leading-[1.85] ltr:leading-relaxed">{t.lead}</p>
            <p className="max-w-[62ch] text-lg text-muted">{t.text}</p>
            <p className="border-t border-line pt-6 font-display text-lg font-semibold text-cyan">{company.tagline[locale]}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
