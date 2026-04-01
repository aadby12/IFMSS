type BenefitsListProps = {
  benefits: string[];
  id?: string;
  title?: string;
};

export function BenefitsList({
  benefits,
  id,
  title = "Key benefits",
}: BenefitsListProps) {
  return (
    <section aria-labelledby={id}>
      <h2
        id={id}
        className="text-lg font-semibold tracking-tight text-foreground sm:text-xl"
      >
        {title}
      </h2>
      <ul className="mt-4 space-y-3">
        {benefits.map((item) => (
          <li key={item} className="flex gap-3 text-sm text-muted-foreground">
            <span
              className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"
              aria-hidden
            >
              <svg
                className="size-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </span>
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
