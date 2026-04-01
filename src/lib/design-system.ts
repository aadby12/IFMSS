/**
 * Public-site layout and surface patterns. Color, radius, shadow, and type
 * tokens live in `src/app/globals.css` (`:root` and `@theme inline`).
 *
 * Prefer Tailwind semantic utilities: `bg-surface`, `text-brand`,
 * `border-border`, `py-section`, `max-w-[var(--container-max)]`, etc.
 */
export const ds = {
  section: "py-section",
  /** Shop routes: less vertical gap than site-wide sections. */
  shopSectionY: "py-6 sm:py-8 lg:py-10",
  /** Primary content card (services, products, dense panels) */
  card:
    "rounded-xl border border-border bg-surface shadow-sm transition-shadow duration-300 motion-safe:hover:shadow-md",
  /** Subtle panel on default page background */
  panelMuted: "rounded-lg bg-foreground/[0.04]",
} as const;
