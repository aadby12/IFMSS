import { Container } from "@/components/layout/Container";
import { TrackedQuoteLink } from "@/components/analytics/TrackedQuoteLink";

type ServiceDetailCtaProps = {
  label: string;
  href: string;
  serviceTitle: string;
};

export function ServiceDetailCta({
  label,
  href,
  serviceTitle,
}: ServiceDetailCtaProps) {
  return (
    <section
      aria-label={`Get started with ${serviceTitle}`}
      className="border-t border-border bg-brand-muted py-10 text-brand-foreground sm:py-12"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="text-xl font-semibold sm:text-2xl">
              Ready to scope {serviceTitle.toLowerCase()}?
            </h2>
            <p className="mt-2 text-sm text-brand-foreground/90 sm:text-base">
              Share your sites, hours, and priorities — we will respond with a
              practical next step.
            </p>
          </div>
          <TrackedQuoteLink href={href} variant="inverse" className="shrink-0">
            {label}
          </TrackedQuoteLink>
        </div>
      </Container>
    </section>
  );
}
