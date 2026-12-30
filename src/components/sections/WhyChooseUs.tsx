import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";
import { reasons } from "@/data/highlights";
import type { Locale } from "@/types";

export function WhyChooseUs({ locale }: { locale: Locale }) {
  return (
    <section id="why" className="bg-mist py-24 text-navy lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <SectionHeading title={content[locale].why.title} className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start" />
        <Reveal as="ul" variant="stagger" className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title.en} className="border-t border-navy/15 py-8">
              <Icon aria-hidden className="size-8 text-cyan-ink" strokeWidth={1.5} />
              <h3 className="mt-5 text-xl font-semibold leading-normal ltr:leading-snug">{title[locale]}</h3>
              <p className="mt-2 text-navy/75">{text?.[locale]}</p>
            </li>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
