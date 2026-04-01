import Link from "next/link";
import type { InquiryStatus } from "@/lib/supabase/database.types";

type FilterBarProps = {
  basePath: string;
  currentStatus: InquiryStatus | "all";
  currentQuery: string;
};

const statuses: (InquiryStatus | "all")[] = [
  "all",
  "new",
  "contacted",
  "closed",
];

export function FilterBar({
  basePath,
  currentStatus,
  currentQuery,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Status
        </p>
        <div className="flex flex-wrap gap-2">
          {statuses.map((s) => {
            const active = currentStatus === s;
            const href =
              s === "all"
                ? `${basePath}${currentQuery ? `?q=${encodeURIComponent(currentQuery)}` : ""}`
                : `${basePath}?status=${s}${currentQuery ? `&q=${encodeURIComponent(currentQuery)}` : ""}`;
            return (
              <Link
                key={s}
                href={href}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-brand text-brand-foreground shadow-sm"
                    : "border border-border bg-surface text-foreground hover:border-brand/40"
                }`}
              >
                {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
              </Link>
            );
          })}
        </div>
      </div>
      <form method="get" className="w-full sm:max-w-xs">
        {currentStatus !== "all" ? (
          <input type="hidden" name="status" value={currentStatus} />
        ) : null}
        <label htmlFor="admin-filter-q" className="sr-only">
          Search
        </label>
        <div className="flex gap-2">
          <input
            id="admin-filter-q"
            name="q"
            type="search"
            placeholder="Search name or email…"
            defaultValue={currentQuery}
            className="min-w-0 flex-1 rounded-md border border-border bg-surface px-3 py-2 text-sm text-foreground shadow-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
          <button
            type="submit"
            className="shrink-0 rounded-md bg-footer-bg px-3 py-2 text-sm font-semibold text-footer-fg"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
}
