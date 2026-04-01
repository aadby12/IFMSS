import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/services";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article
      id={service.slug}
      className="group scroll-mt-24 overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-b from-surface via-surface to-background/70 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.25)] ring-1 ring-black/[0.03] transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-brand/25 motion-safe:hover:shadow-[0_26px_50px_-20px_rgba(15,118,110,0.28)]"
    >
      {service.image ? (
        <Link
          href={`/services/${service.slug}`}
          className="relative block aspect-[16/10] w-full overflow-hidden bg-muted"
        >
          <Image
            src={service.image}
            alt={service.imageAlt ?? ""}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-500 motion-safe:group-hover:scale-[1.05]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent"
            aria-hidden
          />
          <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-black/25 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur-sm">
            IFMSS
          </span>
        </Link>
      ) : null}
      <div className="p-6 sm:p-7">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          <Link
            href={`/services/${service.slug}`}
            className="transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {service.title}
          </Link>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {service.summary}
        </p>
        <div className="mt-5">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex min-h-10 items-center justify-center rounded-full border border-brand/25 bg-brand/[0.07] px-4 py-2 text-sm font-semibold text-brand transition-[background-color,border-color,transform] duration-200 hover:border-brand/35 hover:bg-brand/[0.11] motion-safe:hover:-translate-y-px"
          >
            View service details
          </Link>
        </div>
      </div>
    </article>
  );
}
