import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ServiceCard } from "@/components/services/ServiceCard";
import { TrackedQuoteLink } from "@/components/analytics/TrackedQuoteLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { companyShortName } from "@/lib/site";
import { getCmsServicesHero } from "@/lib/cms/queries";
import { getAllServices } from "@/lib/services";

export const metadata: Metadata = {
  title: `Services | ${companyShortName}`,
  description:
    "Explore IFMSS facilities management services — hard FM, soft services, security, grounds, waste, and helpdesk support across Ghana.",
};

export default async function ServicesPage() {
  const services = getAllServices();
  const servicesHero = await getCmsServicesHero({
    eyebrow: "What we deliver",
    title: "Facilities management services",
    description:
      "Integrated scopes or standalone streams — each service is structured with clear SLAs, supervision, and reporting so your sites stay predictable.",
    heroImageSrc: "/images/01-hero-fm-team-ghana.png",
    heroImageAlt:
      "IFMSS teams delivering facilities services at a modern commercial site.",
  });

  return (
    <div className="flex flex-1 flex-col">
      <section className="relative overflow-hidden border-b border-border bg-slate-950">
        <div className="absolute inset-0">
          <Image
            src={servicesHero.heroImageSrc}
            alt={servicesHero.heroImageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/55 to-slate-950/80"
          aria-hidden
        />

        <Container className="relative min-h-[64vh] py-16 sm:min-h-[70vh] sm:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm sm:text-xs">
              {servicesHero.eyebrow}
            </p>
            <h1 className="mt-5 text-balance text-[2rem] font-semibold leading-[1.08] tracking-tight text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:text-5xl">
              {servicesHero.title}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
              {servicesHero.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`#${s.slug}`}
                  className="inline-flex rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-sm transition-colors hover:border-white/45 hover:bg-white/16 hover:text-white sm:text-sm"
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-section" aria-label="Service catalogue">
        <Container>
          <ul className="grid gap-6 md:grid-cols-2 xl:gap-8">
            {services.map((service) => (
              <li key={service.slug}>
                <ServiceCard service={service} />
              </li>
            ))}
          </ul>
          <div className="mt-12 rounded-2xl border border-brand/20 bg-gradient-to-br from-brand/[0.06] via-surface to-surface p-6 text-center shadow-[0_18px_40px_-20px_rgba(15,118,110,0.35)] ring-1 ring-brand/10 sm:p-8">
            <p className="text-sm text-muted-foreground sm:text-base">
              Need a bundled programme across several sites? We will align
              mobilisation, governance, and KPIs in one plan.
            </p>
            <div className="mt-5 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:justify-center">
              <TrackedQuoteLink href="/contact#request-quote" variant="primary">
                Request a quote
              </TrackedQuoteLink>
              <ButtonLink href="/#regions" variant="secondary">
                View coverage
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
