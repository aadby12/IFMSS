import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { aboutPage } from "@/lib/about-content";
import { marketingImages } from "@/lib/marketing-images";
import { companyShortName } from "@/lib/site";

export const metadata: Metadata = {
  title: `About | ${companyShortName}`,
  description:
    "Learn how IFMSS delivers dependable facilities management across Ghana — mission, approach, and values.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="border-b border-border bg-surface py-section">
        <Container>
          <PageHeader
            eyebrow={aboutPage.eyebrow}
            title={aboutPage.title}
            description={aboutPage.lead}
          />
        </Container>
      </section>

      <section
        className="border-b border-border bg-background py-section"
        aria-labelledby="stewardship-heading"
      >
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted shadow-sm ring-1 ring-border/50">
              <Image
                src={marketingImages.propertyManagement.src}
                alt={marketingImages.propertyManagement.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            <div>
              <h2
                id="stewardship-heading"
                className="text-xl font-semibold text-foreground sm:text-2xl"
              >
                Stewardship you can see
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                From keys-in-hand coordination to how your sites present to
                visitors, we treat every property as a reflection of your brand.
                Clear accountability, structured reporting, and teams who show up
                professionally — that is how we build long-term partnerships
                across Ghana.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-section" aria-label="About IFMSS detail">
        <Container>
          <div className="mx-auto max-w-3xl space-y-12">
            {aboutPage.sections.map((block) => (
              <div key={block.heading}>
                <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
                  {block.heading}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {block.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section
        className="border-y border-border bg-surface py-section"
        aria-labelledby="values-heading"
      >
        <Container>
          <h2
            id="values-heading"
            className="text-center text-2xl font-semibold text-foreground"
          >
            What we stand for
          </h2>
          <ul className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-3">
            {aboutPage.values.map((v) => (
              <li
                key={v.title}
                className="rounded-xl border border-border bg-background/60 p-5 text-center transition-shadow duration-300 motion-safe:hover:shadow-sm"
              >
                <p className="text-sm font-semibold text-foreground">
                  {v.title}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <div className="mx-auto max-w-2xl rounded-xl border border-border bg-background/80 p-8 text-center">
            <p className="text-sm text-muted-foreground sm:text-base">
              Want to explore how IFMSS could support your portfolio?
            </p>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:justify-center">
              <ButtonLink href="/contact" variant="primary">
                Contact us
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                View services
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
