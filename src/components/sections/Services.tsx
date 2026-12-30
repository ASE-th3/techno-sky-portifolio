import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { content } from "@/data/content";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

export function Services({ locale }: { locale: Locale }) {
  const t = content[locale].services;
  return (
    <section id="services" className="pb-24 lg:pb-32">
      <Container>
        <SectionHeading title={t.title} intro={t.intro} />
        <Reveal as="ul" variant="stagger" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((service) => (
            <li key={service.id} id={service.id} data-anchor className={cn((service.wide || service.tabletWide) && "sm:col-span-2", service.tabletWide && "lg:col-span-1")}>
              <ServiceCard service={service} locale={locale} />
            </li>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
