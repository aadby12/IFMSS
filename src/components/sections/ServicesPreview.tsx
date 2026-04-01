import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getAllServices } from "@/lib/services";

export function ServicesPreview() {
  const previewServices = getAllServices().slice(0, 4);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-section"
    >
      <Container>
        <SectionHeader
          id="services-heading"
          eyebrow="What we do"
          title="Integrated facilities management"
          description="From technical maintenance to front-line services, we keep your environments safe, presentable, and ready for work."
          className="animate-fade-in"
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
          {previewServices.map((item, i) => (
            <li
              key={item.slug}
              className={`animate-fade-in group rounded-xl border border-border bg-surface p-5 shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-md ${
                ["", "animation-delay-100", "animation-delay-200", "animation-delay-300"][i % 4]
              }`}
            >
              <h3 className="text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
              <Link
                href={`/services/${item.slug}`}
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand transition-colors hover:text-brand-muted"
              >
                Learn more
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="animate-fade-in animation-delay-400 mt-10 text-center text-sm text-muted-foreground">
          Need a bundled scope?{" "}
          <Link
            href="/contact"
            className="font-semibold text-brand underline-offset-2 hover:underline"
          >
            Speak with our team
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
