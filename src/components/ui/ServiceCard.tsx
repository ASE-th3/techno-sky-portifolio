import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Locale, Service } from "@/types";
import { HoverCard } from "./HoverCard";
import { NetworkTopology } from "./NetworkArt";

export function ServiceCard({ service, locale }: { service: Service; locale: Locale }) {
  const { icon: Icon, image, wide, topology, title, description } = service;
  const cover = image?.fit === "cover";

  return (
    <HoverCard
      className={cn(
        "group relative isolate flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-line bg-navy-2 p-6 transition-colors duration-300 hover:border-cyan/60 sm:p-7",
        image?.fit === "product" ? "min-h-[25rem]" : image || topology ? "min-h-[22rem]" : "min-h-[14rem] sm:min-h-[17rem]",
      )}
    >
      {cover && (
        <>
          <Image
            src={image.src}
            alt=""
            fill
            sizes={wide ? "(min-width: 1024px) 820px, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"}
            style={{ objectPosition: image.position }}
            className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />
          <div className={cn("absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/75 via-35% to-navy/10", wide && "lg:hidden")} />
          {wide && (
            <div className="absolute inset-0 -z-10 hidden from-navy via-navy/75 via-45% to-transparent lg:block ltr:bg-linear-to-r rtl:bg-linear-to-l" />
          )}
        </>
      )}
      {image?.fit === "product" && (
        <Image
          src={image.src}
          alt=""
          width={734}
          height={1000}
          sizes="180px"
          className="absolute end-7 top-7 -z-10 h-48 w-auto transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none"
        />
      )}
      {topology && (
        <NetworkTopology className="absolute end-6 top-6 -z-10 w-[62%] sm:w-[52%] lg:end-10 lg:top-1/2 lg:-translate-y-1/2" />
      )}

      <span className="grid size-13 place-items-center rounded-xl border border-cyan/35 bg-navy/85 text-cyan transition-colors duration-300 group-hover:bg-cyan group-hover:text-navy">
        <Icon aria-hidden className="size-6" strokeWidth={1.75} />
      </span>
      <div className={cn("pt-10", topology ? "sm:max-w-[42%]" : wide && "lg:max-w-[46%]")}>
        <h3 className="text-xl font-semibold leading-normal ltr:leading-snug">{title[locale]}</h3>
        <p className={cn("mt-2 leading-relaxed", cover ? "text-white/85" : "text-muted")}>{description[locale]}</p>
      </div>
    </HoverCard>
  );
}
