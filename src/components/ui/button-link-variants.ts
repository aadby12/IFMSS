export type ButtonLinkVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "inverse"
  | "inverseOutline";

export const buttonLinkVariants: Record<ButtonLinkVariant, string> = {
  primary:
    "bg-brand text-brand-foreground shadow-sm hover:bg-brand-muted hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  secondary:
    "border border-border bg-surface text-foreground shadow-sm hover:border-brand/40 hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  ghost:
    "text-brand hover:bg-brand/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  inverse:
    "border border-transparent bg-brand-foreground text-brand shadow-sm hover:bg-white hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
  inverseOutline:
    "border border-brand-foreground/35 bg-transparent text-brand-foreground shadow-sm hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
};
