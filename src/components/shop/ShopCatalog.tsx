"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/products/ProductCard";
import { ShopBrowseLayout } from "@/components/shop/ShopBrowseLayout";
import { ShopCatalogToolbar } from "@/components/shop/ShopCatalogToolbar";
import {
  filterProducts,
  type Category,
  type Product,
  type ProductSort,
} from "@/lib/products";

export type ShopCatalogMode = "store" | "category";

export type ShopCatalogProps = {
  products: Product[];
  categories: Category[];
  categoryCounts: Record<string, number>;
  storeTotal: number;
  mode: ShopCatalogMode;
  activeCategory?: Category;
};

export function ShopCatalog({
  products: sourceProducts,
  categories,
  categoryCounts,
  storeTotal,
  mode,
  activeCategory,
}: ShopCatalogProps) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<ProductSort>("featured");

  const filtered = useMemo(
    () =>
      filterProducts(sourceProducts, {
        query,
        categorySlug: "all",
        sort,
      }),
    [sourceProducts, query, sort],
  );

  const poolTotal = sourceProducts.length;

  const resultsLine = (() => {
    const q = query.trim();
    if (q) {
      if (filtered.length === 0) {
        return "No products match your search.";
      }
      return `${filtered.length} of ${poolTotal} product${
        poolTotal !== 1 ? "s" : ""
      } match your search`;
    }
    if (mode === "category" && activeCategory) {
      return `${filtered.length} product${
        filtered.length !== 1 ? "s" : ""
      } in ${activeCategory.name}`;
    }
    return `${filtered.length} product${filtered.length !== 1 ? "s" : ""}`;
  })();

  return (
    <ShopBrowseLayout
      categories={categories}
      categoryCounts={categoryCounts}
      storeTotal={storeTotal}
    >
      <div className="space-y-4 sm:space-y-5">
        {mode === "category" && activeCategory ? (
          <header className="rounded-[1.5rem] border border-border/70 bg-surface/88 p-4 shadow-sm ring-1 ring-black/[0.03] sm:p-5">
            <p className="text-sm text-muted-foreground">
              <Link
                href="/shop"
                className="font-semibold text-brand underline-offset-2 hover:underline"
              >
                All products
              </Link>
              <span aria-hidden className="mx-2 text-border">
                /
              </span>
              <span className="text-foreground">{activeCategory.name}</span>
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {activeCategory.name}
            </h1>
            {activeCategory.description ? (
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {activeCategory.description}
              </p>
            ) : null}
          </header>
        ) : null}

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {mode === "category" && activeCategory
                  ? `${activeCategory.name} products`
                  : "Explore products"}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Search, sort, and move straight to checkout.
              </p>
            </div>
            <div className="inline-flex w-fit rounded-full border border-border/80 bg-background/80 px-3.5 py-1.5 text-sm font-medium text-muted-foreground">
              {resultsLine}
            </div>
          </div>
          <ShopCatalogToolbar
            query={query}
            onQueryChange={setQuery}
            sort={sort}
            onSortChange={setSort}
          />
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-[1.75rem] border border-dashed border-border bg-surface/70 px-6 py-14 text-center shadow-sm">
            <p className="text-base font-semibold text-foreground">
              Nothing matches this view yet
            </p>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {query.trim()
                ? "Try another keyword, browse a different category, or clear the search field to see more results."
                : "No products are listed here yet."}
            </p>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-3 min-[480px]:gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4 lg:gap-5 xl:gap-6">
            {filtered.map((product, index) => (
              <li key={product.slug}>
                <ProductCard
                  product={product}
                  listIndex={index}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </ShopBrowseLayout>
  );
}
