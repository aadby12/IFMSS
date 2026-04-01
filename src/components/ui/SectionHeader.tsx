import { EyebrowLabel } from "@/components/ui/EyebrowLabel";

type SectionHeaderProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`max-w-2xl ${isCenter ? "mx-auto flex flex-col items-center text-center" : ""} ${className}`.trim()}
    >
      {eyebrow ? (
        <p className={isCenter ? "flex justify-center" : ""}>
          <EyebrowLabel>{eyebrow}</EyebrowLabel>
        </p>
      ) : null}
      <h2
        id={id}
        className={`text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl ${
          eyebrow ? "mt-3" : ""
        }`}
      >
        {title}
      </h2>
      {description ? (
        <span
          className={`mt-4 block h-0.5 w-11 shrink-0 rounded-full bg-brand/45 ${
            isCenter ? "mx-auto" : ""
          }`}
          aria-hidden
        />
      ) : null}
      {description ? (
        <p
          className={`mt-4 text-pretty text-base leading-relaxed text-muted-foreground md:text-[1.0625rem] md:leading-relaxed ${
            isCenter ? "max-w-2xl" : ""
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
