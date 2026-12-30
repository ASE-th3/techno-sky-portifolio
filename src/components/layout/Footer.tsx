import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { company } from "@/data/company";
import { content } from "@/data/content";
import { navigation } from "@/data/navigation";
import { services } from "@/data/services";
import type { Locale } from "@/types";

const linkClass = "inline-block py-1.5 text-muted transition-colors hover:text-cyan";

export function Footer({ locale }: { locale: Locale }) {
  const t = content[locale].footer;
  return (
    <footer className="border-t border-line bg-navy pt-16 sm:pt-20">
      <Container>
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_1.5fr_1fr]">
          <div>
            <Image src="/images/brand/logo.webp" alt={company.name.en} width={877} height={518} sizes="200px" className="h-auto w-48" />
            <p className="mt-6 font-display font-semibold">{company.name[locale]}</p>
            <p className="mt-2 max-w-[34ch] text-muted">{t.description}</p>
          </div>
          <nav aria-labelledby="footer-links">
            <h2 id="footer-links" className="mb-3 font-semibold">{t.links}</h2>
            <ul>
              {navigation.map(({ id, label }) => (
                <li key={id}><a href={`#${id}`} className={linkClass}>{label[locale]}</a></li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className="mb-3 font-semibold">{t.services}</h2>
            <ul>
              {services.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`} className={linkClass}>{title[locale]}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="mb-3 font-semibold">{t.contact}</h2>
            <ul>
              <li><a href={`mailto:${company.email}`} dir="ltr" className={linkClass}>{company.email}</a></li>
              <li><a href={company.phone.href} dir="ltr" className={linkClass}>{company.phone.display}</a></li>
              <li><a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>{t.whatsapp}</a></li>
              <li className="py-1.5 text-muted">{company.location[locale]}</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-line py-8 text-muted md:flex-row-reverse md:items-center md:justify-between">
          <p className="font-medium text-white">
            <bdi>{company.name.en}</bdi> — {t.tagline}
          </p>
          <p className="text-sm">
            © {new Date().getFullYear()} <bdi>{company.name.en}</bdi>. {t.rights}
          </p>
        </div>
      </Container>
    </footer>
  );
}
