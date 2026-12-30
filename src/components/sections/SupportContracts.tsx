import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";
import { supportOptions } from "@/data/highlights";
import type { Locale } from "@/types";

export function SupportContracts({ locale }: { locale: Locale }) {
  const t = content[locale].support;
  return (
    <section id="support" className="pb-24 lg:pb-32">
      <Container>
        <div className="grid gap-12 rounded-3xl bg-cyan p-6 text-navy sm:p-10 lg:grid-cols-12 lg:gap-16 lg:p-16">
          <div className="lg:col-span-7">
            <SectionHeading title={t.title} />
            <Reveal>
              <p className="mt-6 text-lg font-medium leading-[1.9] ltr:leading-relaxed lg:text-xl lg:leading-[1.9]">{t.text}</p>
              <Button href="#contact" variant="navy" arrow className="mt-9 w-full sm:w-auto sm:px-8 sm:text-lg">{t.cta}</Button>
            </Reveal>
          </div>
          <Reveal as="ul" variant="stagger" className="self-center lg:col-span-5">
            {supportOptions.map(({ icon: Icon, title }) => (
              <li key={title.en} className="flex items-center gap-5 border-t border-navy/20 py-5 first:border-t-0">
                <span className="grid size-13 shrink-0 place-items-center rounded-xl bg-navy text-cyan">
                  <Icon aria-hidden className="size-6" strokeWidth={1.75} />
                </span>
                <h3 className="text-lg font-semibold leading-normal">{title[locale]}</h3>
              </li>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
