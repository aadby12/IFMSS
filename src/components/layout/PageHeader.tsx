import { EyebrowLabel } from "@/components/ui/EyebrowLabel";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  /** Denser type and spacing (e.g. shop listing headers). */
  compact?: boolean;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  className = "",
  compact = false,
}: PageHeaderProps) {
  const titleCls = compact
    ? "mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
    : "mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.35rem] lg:leading-tight";

  const descCls = compact
    ? "mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base"
    : "text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg";

  if (description && !compact) {
    return (
      <header className={className}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-14">
          <div className="min-w-0 max-w-xl">
            {eyebrow ? (
              <p>
                <EyebrowLabel>{eyebrow}</EyebrowLabel>
              </p>
            ) : null}
            <h1 className={`text-balance ${titleCls}`}>{title}</h1>
            <span
              className="mt-4 block h-0.5 w-12 rounded-full bg-brand/45"
              aria-hidden
            />
          </div>
          <p
            className={`max-w-md shrink-0 rounded-2xl border border-border/80 bg-gradient-to-br from-surface via-surface to-brand/[0.06] px-5 py-4 shadow-sm ring-1 ring-border/40 lg:py-5 ${descCls}`}
          >
            {description}
          </p>
        </div>
      </header>
    );
  }

  return (
    <header className={`max-w-3xl ${className}`.trim()}>
      {eyebrow ? (
        <p>
          <EyebrowLabel>{eyebrow}</EyebrowLabel>
        </p>
      ) : null}
      <h1 className={`text-balance ${titleCls}`}>{title}</h1>
      {description ? (
        <>
          <span
            className="mt-3 block h-0.5 w-12 rounded-full bg-brand/45 sm:mt-4"
            aria-hidden
          />
          <p className={`mt-3 sm:mt-4 ${descCls}`}>{description}</p>
        </>
      ) : null}
    </header>
  );
}
