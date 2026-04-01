import { Container } from "@/components/layout/Container";
import { TrackedQuoteLink } from "@/components/analytics/TrackedQuoteLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { ctaBand } from "@/lib/homepage-content";

export function CtaSection() {
  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="border-t border-border bg-brand-muted py-section text-brand-foreground"
    >
      <Container>
        <div className="animate-fade-in mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="flex justify-center">
            <EyebrowLabel variant="onBrand">Next step</EyebrowLabel>
          </p>
          <h2
            id="cta-heading"
            className="mt-3 text-balance text-2xl font-semibold tracking-tight sm:mt-4 sm:text-3xl"
          >
            {ctaBand.title}
          </h2>
          <span
            className="mt-4 block h-0.5 w-11 rounded-full bg-brand-foreground/35"
            aria-hidden
          />
          <p className="mt-4 max-w-2xl text-pretty text-base text-brand-foreground/90 sm:text-lg">
            {ctaBand.description}
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <TrackedQuoteLink href={ctaBand.primaryHref} variant="inverse">
              {ctaBand.primaryLabel}
            </TrackedQuoteLink>
            <ButtonLink href={ctaBand.secondaryHref} variant="inverseOutline">
              {ctaBand.secondaryLabel}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
