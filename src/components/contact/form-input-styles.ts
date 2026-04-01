export function fieldClassName(invalid?: boolean): string {
  return [
    "w-full rounded-md border bg-surface px-3 py-2.5 text-sm text-foreground shadow-sm outline-none transition-[border-color,box-shadow,background-color] duration-200 disabled:cursor-not-allowed disabled:opacity-50",
    invalid
      ? "border-red-600 focus:border-red-600 focus:ring-2 focus:ring-red-600/25"
      : "border-border focus:border-brand focus:ring-2 focus:ring-brand/20",
  ].join(" ");
}
