import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { aboutPreview } from "@/lib/homepage-content";

export function AboutPreview() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-y border-border bg-surface py-section"
    >
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div className="animate-fade-in">
            <SectionHeader
              id="about-heading"
              eyebrow={aboutPreview.eyebrow}
              title={aboutPreview.title}
            />
            <div className="mt-6 space-y-4 text-muted-foreground">
              {aboutPreview.paragraphs.map((p, i) => (
                <p key={i} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-8">
              <ButtonLink href={aboutPreview.ctaHref} variant="secondary">
                {aboutPreview.ctaLabel}
              </ButtonLink>
            </div>
          </div>
          <div className="animate-fade-in animation-delay-200">
            <div className="rounded-2xl border border-border bg-background/80 p-6 sm:p-8">
              <dl className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-lg border border-border/80 bg-surface p-4 transition-shadow duration-300 hover:shadow-sm">
                  <dt className="text-xs font-medium text-muted-foreground">
                    Focus
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-foreground">
                    Reliability
                  </dd>
                </div>
                <div className="rounded-lg border border-border/80 bg-surface p-4 transition-shadow duration-300 hover:shadow-sm">
                  <dt className="text-xs font-medium text-muted-foreground">
                    Model
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-foreground">
                    Integrated FM
                  </dd>
                </div>
                <div className="rounded-lg border border-border/80 bg-surface p-4 transition-shadow duration-300 hover:shadow-sm sm:col-span-2">
                  <dt className="text-xs font-medium text-muted-foreground">
                    Reporting
                  </dt>
                  <dd className="mt-1 text-lg font-medium text-foreground">
                    Structured KPIs, work orders, and periodic reviews with your
                    stakeholders.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
