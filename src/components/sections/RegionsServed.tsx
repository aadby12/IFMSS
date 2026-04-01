import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { regions } from "@/lib/regions";

export function RegionsServed() {
  return (
    <section
      id="regions"
      aria-labelledby="regions-heading"
      className="border-y border-border bg-surface py-section"
    >
      <Container>
        <SectionHeader
          id="regions-heading"
          eyebrow="Coverage"
          title="Regions we serve"
          description="Headquartered for responsive coverage in Ghana, with programmes scaled to your locations and service mix."
          align="center"
          className="animate-fade-in max-w-3xl"
        />
        <ul className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {regions.map((region, i) => (
            <li
              key={region.name}
              className={`animate-fade-in rounded-xl border border-border bg-background/60 px-5 py-4 transition-all duration-300 motion-safe:hover:border-brand/30 motion-safe:hover:shadow-sm ${
                ["", "animation-delay-100", "animation-delay-200", "animation-delay-300", "animation-delay-400"][i]
              }`}
            >
              <p className="font-semibold text-foreground">{region.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {region.detail}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-sm text-muted-foreground">
          <Link
            href="/contact#request-quote"
            className="font-semibold text-brand underline-offset-2 hover:underline"
          >
            Need service outside these areas? Talk to our team
          </Link>
        </p>
      </Container>
    </section>
  );
}
