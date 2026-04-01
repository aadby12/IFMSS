import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { BenefitsList } from "@/components/services/BenefitsList";
import { ServiceDetailCta } from "@/components/services/ServiceDetailCta";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { companyShortName } from "@/lib/site";
import {
  getAllServices,
  getServiceBySlug,
  getServiceSlugs,
} from "@/lib/services";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: `Service | ${companyShortName}` };
  }
  return {
    title: `${service.title} | ${companyShortName}`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const others = getAllServices().filter((s) => s.slug !== service.slug);

  return (
    <div className="flex flex-1 flex-col">
      <section className="border-b border-border bg-surface py-section">
        <Container>
          <nav className="text-sm text-muted-foreground" aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/services" className="hover:text-foreground">
                  Services
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="font-medium text-foreground">{service.title}</li>
            </ol>
          </nav>
          <p className="mt-5">
            <EyebrowLabel>Service</EyebrowLabel>
          </p>
          <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {service.title}
          </h1>
          <span
            className="mt-4 block h-0.5 w-12 rounded-full bg-brand/45"
            aria-hidden
          />
          <p className="mt-4 max-w-3xl text-pretty text-base text-muted-foreground sm:text-lg">
            {service.summary}
          </p>
        </Container>
      </section>

      <section className="py-section" aria-labelledby="service-overview">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_min(28rem,100%)] lg:gap-14 lg:items-start">
            <div>
              <h2
                id="service-overview"
                className="text-lg font-semibold text-foreground sm:text-xl"
              >
                Overview
              </h2>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted-foreground sm:text-base">
                {service.description}
              </p>
            </div>
            <aside className="space-y-6">
              {service.image ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-muted shadow-sm">
                  <Image
                    src={service.image}
                    alt={service.imageAlt ?? service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 28rem"
                    className="object-cover object-center"
                    priority
                  />
                </div>
              ) : null}
              <div className="rounded-xl border border-border bg-background/80 p-6">
                <BenefitsList
                  id="benefits-heading"
                  benefits={service.benefits}
                  title="Benefits"
                />
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <ServiceDetailCta
        label={service.cta.label}
        href={service.cta.href}
        serviceTitle={service.title}
      />

      <section className="border-t border-border py-section" aria-label="Other services">
        <Container>
          <h2 className="text-lg font-semibold text-foreground">
            Other services
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="inline-flex rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-brand/40 hover:text-brand"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ButtonLink href="/services" variant="secondary">
              Back to all services
            </ButtonLink>
          </div>
        </Container>
      </section>
    </div>
  );
}
