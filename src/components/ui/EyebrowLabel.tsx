import type { ReactNode } from "react";

type EyebrowLabelProps = {
  children: ReactNode;
  /** Use on teal / brand-dark bands (e.g. CTA section). */
  variant?: "default" | "onBrand";
  className?: string;
};

export function EyebrowLabel({
  children,
  variant = "default",
  className = "",
}: EyebrowLabelProps) {
  const base =
    "inline-flex items-center rounded-full px-3 py-1 text-[0.8125rem] font-medium leading-tight ring-1 ring-inset";
  const styles =
    variant === "onBrand"
      ? "bg-white/15 text-brand-foreground ring-white/25"
      : "bg-brand/[0.09] text-brand ring-brand/[0.14]";

  return (
    <span className={`${base} ${styles} ${className}`.trim()}>{children}</span>
  );
}
