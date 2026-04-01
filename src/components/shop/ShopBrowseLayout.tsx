import type { ReactNode } from "react";
import { ShopCategorySidebar } from "@/components/shop/ShopCategorySidebar";
import type { Category } from "@/lib/products";

type ShopBrowseLayoutProps = {
  categories: Category[];
  categoryCounts: Record<string, number>;
  storeTotal: number;
  /** Highlights a category row when the URL is not `/shop/category/[slug]` (e.g. product page). */
  activeCategorySlug?: string;
  children: ReactNode;
};

export function ShopBrowseLayout({
  categories,
  categoryCounts,
  storeTotal,
  activeCategorySlug,
  children,
}: ShopBrowseLayoutProps) {
  return (
    <div className="flex flex-col gap-6 md:gap-8 lg:flex-row lg:items-start lg:gap-9 xl:gap-10">
      <ShopCategorySidebar
        categories={categories}
        counts={categoryCounts}
        storeTotal={storeTotal}
        activeCategorySlug={activeCategorySlug}
      />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
