import { Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { company } from "@/data/company";
import { content } from "@/data/content";
import type { Locale } from "@/types";
import { ContactForm } from "./ContactForm";

export function Contact({ locale }: { locale: Locale }) {
  const t = content[locale].contact;
  const details = [
    { icon: Mail, label: t.emailLabel, value: company.email, href: `mailto:${company.email}` },
    { icon: Phone, label: t.phoneLabel, value: company.phone.display, href: company.phone.href },
    { icon: MapPin, label: t.locationLabel, value: company.location[locale] },
  ];
  return (
    <section id="contact" className="py-24 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading title={t.title} intro={t.intro} />
          <Reveal as="dl" variant="stagger" className="mt-10">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-5 border-t border-line py-5">
                <Icon aria-hidden className="size-6 shrink-0 text-cyan" strokeWidth={1.75} />
                <div className="min-w-0">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="text-lg font-medium break-words">
                    {href ? (
                      <a href={href} className="transition-colors hover:text-cyan"><bdi dir="ltr">{value}</bdi></a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </Reveal>
          <Button href={company.whatsapp} external variant="outline" className="mt-4 w-full sm:w-auto" icon={<WhatsAppIcon className="size-5 text-cyan" />}>
            {t.whatsapp}
          </Button>
        </div>
        <Reveal className="lg:col-span-7">
          <ContactForm t={t.form} />
        </Reveal>
      </Container>
    </section>
  );
}
