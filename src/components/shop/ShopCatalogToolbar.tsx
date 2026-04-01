"use client";

import { ShopSortMenu } from "@/components/shop/ShopSortMenu";
import type { ProductSort } from "@/lib/products";

const searchInputClass =
  "w-full rounded-2xl border border-border/80 bg-surface py-3 pl-10 pr-3.5 text-sm text-foreground shadow-sm outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted-foreground/75 hover:border-brand/20 focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:cursor-not-allowed disabled:opacity-50";

type ShopCatalogToolbarProps = {
  query: string;
  onQueryChange: (value: string) => void;
  sort: ProductSort;
  onSortChange: (value: ProductSort) => void;
};

export function ShopCatalogToolbar({
  query,
  onQueryChange,
  sort,
  onSortChange,
}: ShopCatalogToolbarProps) {
  return (
    <div
      className="relative overflow-hidden rounded-[1.75rem] border border-border/60 bg-gradient-to-br from-surface via-surface to-brand/[0.05] p-[1px] shadow-[0_18px_50px_-28px_rgba(15,23,42,0.22)] ring-1 ring-black/[0.04] motion-safe:animate-toolbar-in"
      role="search"
      aria-label="Search and sort products"
    >
      <div className="flex flex-col gap-4 rounded-[1.68rem] bg-surface/92 p-4 backdrop-blur-sm md:flex-row md:items-end md:gap-5 md:p-5 lg:p-6">
        <div className="min-w-0 flex-1">
          <label
            htmlFor="catalog-search"
            className="block text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground"
          >
            Search catalog
          </label>
          <div className="relative mt-2">
            <SearchGlyph className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/80" />
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Name, keyword, or SKU notes…"
              autoComplete="off"
              className={searchInputClass}
            />
          </div>
        </div>
        <div className="md:w-[14rem]">
          <ShopSortMenu sort={sort} onSortChange={onSortChange} />
        </div>
      </div>
    </div>
  );
}

function SearchGlyph({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
  );
}
