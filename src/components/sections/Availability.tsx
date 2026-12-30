import { MapPin, MonitorSmartphone } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";
import type { Locale } from "@/types";

export function Availability({ locale }: { locale: Locale }) {
  const t = content[locale].availability;
  const modes = [
    { icon: MapPin, ...t.onsite },
    { icon: MonitorSmartphone, ...t.remote },
  ];
  return (
    <section id="availability" className="overflow-clip bg-navy-2 py-24 lg:py-32">
      <Container>
        <SectionHeading title={t.title} className="mx-auto max-w-3xl text-center" />
        <div className="relative mt-16">
          {/* The link between the site visit and the remote session. */}
          <svg aria-hidden viewBox="0 0 100 2" preserveAspectRatio="none" className="absolute inset-x-1/4 top-24 hidden h-0.5 w-1/2 md:block">
            <line x1="0" x2="100" y1="1" y2="1" stroke="var(--color-muted)" strokeOpacity=".35" strokeWidth="2" />
            <line x1="0" x2="100" y1="1" y2="1" className="link-pulse" stroke="var(--color-cyan)" strokeWidth="2" />
          </svg>
          <Reveal as="ul" variant="stagger" className="relative grid gap-14 md:grid-cols-2">
            {modes.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col items-center text-center">
                <span className="grid size-48 place-items-center rounded-full border border-cyan/15 bg-navy-2">
                  <span className="grid size-36 place-items-center rounded-full border border-cyan/30">
                    <span className="grid size-24 place-items-center rounded-full bg-cyan text-navy">
                      <Icon aria-hidden className="size-10" strokeWidth={1.5} />
                    </span>
                  </span>
                </span>
                <h3 className="mt-7 text-2xl font-semibold leading-normal">{title}</h3>
                <p className="mt-2 max-w-[36ch] text-lg text-muted">{text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
