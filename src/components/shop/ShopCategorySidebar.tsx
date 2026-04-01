"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Category } from "@/lib/products";

type ShopCategorySidebarProps = {
  categories: Category[];
  counts: Record<string, number>;
  storeTotal: number;
  /** When set, that category row is active (e.g. on `/shop/product/…`). */
  activeCategorySlug?: string;
};

export function ShopCategorySidebar({
  categories,
  counts,
  storeTotal,
  activeCategorySlug,
}: ShopCategorySidebarProps) {
  const pathname = usePathname();
  const isAllShop = pathname === "/shop" || pathname === "/shop/";

  const linkBase =
    "flex w-full items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 text-left text-sm transition-[border-color,background-color,box-shadow,color,transform] duration-300 ease-out motion-safe:hover:-translate-y-px";
  const inactive =
    "border-transparent bg-transparent text-muted-foreground hover:border-border/80 hover:bg-brand/[0.04] hover:text-foreground";
  const active =
    "border-brand/25 bg-brand/[0.08] font-semibold text-brand shadow-sm ring-1 ring-brand/15";

  const countClass = "tabular-nums text-xs text-muted-foreground";

  return (
    <>
      {/* Mobile / tablet: horizontal scroller */}
      <div className="lg:hidden">
        <div className="rounded-3xl border border-border/70 bg-surface/85 p-3 shadow-sm ring-1 ring-black/[0.03]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Categories
            </p>
            <p className="text-xs text-muted-foreground">{storeTotal} items</p>
          </div>
          <div className="mt-3 flex snap-x snap-mandatory scroll-pl-1 gap-2 overflow-x-auto scroll-smooth pb-1 pt-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <Link
            href="/shop"
            className={`shrink-0 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${
              isAllShop
                ? "border-brand/40 bg-brand/10 text-brand"
                : "border-border/80 bg-surface text-muted-foreground hover:border-brand/30 hover:text-foreground"
            }`}
          >
            All ({storeTotal})
          </Link>
          {categories.map((c) => {
            const href = `/shop/category/${c.slug}`;
            const activeCat =
              pathname === href ||
              (!!activeCategorySlug && c.slug === activeCategorySlug);
            const n = counts[c.slug] ?? 0;
            return (
              <Link
                key={c.slug}
                href={href}
                className={`max-w-[85vw] snap-start shrink-0 truncate rounded-full border px-3.5 py-2 text-sm font-medium transition-[colors,transform] duration-200 motion-safe:active:scale-[0.97] ${
                  activeCat
                    ? "border-brand/40 bg-brand/10 text-brand"
                    : "border-border/80 bg-surface text-muted-foreground hover:border-brand/30 hover:text-foreground"
                }`}
              >
                {c.name}{" "}
                <span className="tabular-nums text-muted-foreground">({n})</span>
              </Link>
            );
          })}
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <aside
        className="hidden lg:block lg:w-[17rem] xl:w-[18rem] lg:shrink-0"
        aria-label="Product categories"
      >
        <div className="sticky top-24 rounded-[1.75rem] border border-border/70 bg-surface/92 p-4 shadow-[0_18px_44px_-28px_rgba(15,23,42,0.18)] ring-1 ring-black/[0.03]">
          <div className="border-b border-border/70 pb-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Categories
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Move between product groups quickly.
            </p>
          </div>
          <nav className="space-y-1 pt-3">
            <Link
              href="/shop"
              className={`${linkBase} ${isAllShop ? active : inactive}`}
            >
              <span>All products</span>
              <span className={countClass}>({storeTotal})</span>
            </Link>
            {categories.map((c) => {
              const href = `/shop/category/${c.slug}`;
              const here =
                pathname === href ||
                (!!activeCategorySlug && c.slug === activeCategorySlug);
              const n = counts[c.slug] ?? 0;
              return (
                <Link
                  key={c.slug}
                  href={href}
                  className={`${linkBase} ${here ? active : inactive}`}
                >
                  <span className="min-w-0 flex-1 leading-relaxed">{c.name}</span>
                  <span className={countClass}>({n})</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
