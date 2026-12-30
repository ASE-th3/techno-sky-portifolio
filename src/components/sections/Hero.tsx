import { Headset, Network, Server } from "lucide-react";
import Image from "next/image";
import { Words } from "@/components/animations/AnimatedText";
import { HeroStage } from "@/components/animations/HeroStage";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { NetworkMesh } from "@/components/ui/NetworkArt";
import { Swoosh } from "@/components/ui/Swoosh";
import { content } from "@/data/content";
import { areas } from "@/data/highlights";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

const CHIPS = [
  { icon: Network, place: "end-[39%] top-[21%]" },
  { icon: Server, place: "end-[5%] top-[35%]" },
  { icon: Headset, place: "end-[34%] top-[66%]" },
];

export function Hero({ locale }: { locale: Locale }) {
  const t = content[locale].hero;
  return (
    <HeroStage className="relative isolate flex min-h-svh flex-col overflow-clip">
      <NetworkMesh className="mesh-mask absolute inset-y-0 start-0 -z-20 h-full w-full opacity-70 lg:w-[62%]" />

      {/* The photo and arc are drawn for RTL and mirrored together for English. */}
      <div
        data-hero-visual
        className="absolute inset-x-0 top-0 -z-10 h-[56svh] lg:inset-x-auto lg:end-0 lg:h-full lg:w-[58%]"
      >
        <div className="relative h-full ltr:-scale-x-100">
          <div className="hero-mask absolute inset-0 overflow-hidden">
            <Image
              data-hero-photo
              src="/images/hero/server-room-engineer.webp"
              alt={t.imageAlt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover object-[50%_25%]"
            />
            <div className="absolute inset-0 bg-navy/25" />
            {/* Keeps the navigation readable over the bright ceiling. */}
            <div className="absolute inset-x-0 top-0 h-44 bg-linear-to-b from-navy via-navy/70 to-transparent" />
          </div>
          <Swoosh className="absolute bottom-[16%] left-[-4%] hidden w-[92%] lg:block" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 -z-10 hidden xl:block" aria-hidden>
        {CHIPS.map(({ icon: Icon, place }, i) => (
          <div key={i} data-hero-float className={cn("absolute", place)}>
            <div data-hero-chip className="flex items-center gap-2.5 rounded-xl border border-cyan/30 bg-navy/90 px-4 py-2.5 text-sm font-medium">
              <Icon className="size-4.5 text-cyan" />
              {t.chips[i]}
            </div>
          </div>
        ))}
      </div>

      <Container className="flex flex-1 flex-col justify-end pb-10 pt-[38svh] lg:justify-center lg:pb-12 lg:pt-28">
        <div className="lg:max-w-[27rem] xl:max-w-[38rem]">
          <h1
            data-hero-text
            className="text-[clamp(2rem,3.7vw,3.5rem)] font-bold leading-[1.4] ltr:text-[clamp(2rem,3.2vw,2.75rem)] ltr:leading-[1.14] ltr:tracking-tight"
          >
            <span className="block"><Words text={t.title} /></span>{" "}
            <span className="block text-cyan"><Words text={t.titleAccent} /></span>
          </h1>
          <div data-hero-text>
            <p data-hero-fade className="mt-5 max-w-[54ch] text-lg text-white/85 lg:text-xl lg:leading-relaxed">{t.text}</p>
          </div>
          <div data-hero-text className="mt-8">
            <div data-hero-fade className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button href="#services" arrow>{t.primary}</Button>
              <Button href="#contact" variant="outline">{t.secondary}</Button>
            </div>
          </div>
        </div>
      </Container>

      <div data-hero-text>
        <div data-hero-fade className="border-t border-line bg-navy/80">
          <Container>
            <ul className="grid grid-cols-2 lg:grid-cols-4">
              {areas.map(({ serviceId, icon: Icon, title }) => (
                <li key={serviceId}>
                  <a
                    href={`#${serviceId}`}
                    className="flex h-full items-center gap-3 py-4 font-medium text-white/85 transition-colors hover:text-cyan lg:py-6 lg:text-lg"
                  >
                    <Icon aria-hidden className="size-6 shrink-0 text-cyan" strokeWidth={1.75} />
                    {title[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </div>
    </HeroStage>
  );
}
