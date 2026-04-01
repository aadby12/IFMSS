import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { testimonials } from "@/lib/homepage-content";
import { marketingImages } from "@/lib/marketing-images";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-section"
    >
      <Container>
        <SectionHeader
          id="testimonials-heading"
          eyebrow="Client voices"
          title="What our partners say"
          description="Teams measure us on uptime, clarity, and how calmly sites run — here is how a few partners describe the day-to-day."
          align="center"
          className="animate-fade-in max-w-3xl"
        />
        <div className="animate-fade-in animation-delay-100 relative mx-auto mt-10 aspect-[21/9] min-h-[8rem] max-w-5xl overflow-hidden rounded-2xl border border-border bg-muted shadow-sm ring-1 ring-border/40 sm:min-h-[10rem] lg:mt-12">
          <Image
            src={marketingImages.teamTrust.src}
            alt={marketingImages.teamTrust.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 64rem"
            className="object-cover object-center"
          />
        </div>
        <ul className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <li
              key={t.name}
              className={`animate-fade-in flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-md ${
                ["", "animation-delay-100", "animation-delay-200"][i]
              }`}
            >
              <blockquote className="flex flex-1 flex-col">
                <p className="text-sm leading-relaxed text-foreground">
                  <span className="text-brand" aria-hidden>
                    &ldquo;
                  </span>
                  {t.quote}
                  <span className="text-brand" aria-hidden>
                    &rdquo;
                  </span>
                </p>
                <footer className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t.role}, {t.org}
                  </p>
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
