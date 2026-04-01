import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { whyChooseUs } from "@/lib/homepage-content";

function IconClipboard() {
  return (
    <svg
      className="size-6 text-brand"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
      />
    </svg>
  );
}

function IconShield() {
  return (
    <svg
      className="size-6 text-brand"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      />
    </svg>
  );
}

function IconChat() {
  return (
    <svg
      className="size-6 text-brand"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
      />
    </svg>
  );
}

function IconScale() {
  return (
    <svg
      className="size-6 text-brand"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
      />
    </svg>
  );
}

const icons = [IconClipboard, IconShield, IconChat, IconScale] as const;

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-heading"
      className="py-section"
    >
      <Container>
        <SectionHeader
          id="why-heading"
          eyebrow="Why IFMSS"
          title="Why organisations choose us"
          description="We are measured on uptime, cleanliness, and how calmly your sites run day to day — not on buzzwords."
          className="animate-fade-in"
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:gap-6">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[i] ?? IconClipboard;
            return (
              <li
                key={item.title}
                className={`group animate-fade-in flex gap-4 rounded-xl border border-border bg-surface p-5 shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-md ${
                  ["", "animation-delay-100", "animation-delay-200", "animation-delay-300"][i]
                }`}
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand/10 transition-colors duration-300 group-hover:bg-brand/15">
                  <Icon />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
