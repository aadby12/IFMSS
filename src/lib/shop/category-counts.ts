import type { Category, Product } from "@/lib/products";

export function categoryProductCounts(
  allProducts: Product[],
  categories: Category[],
): { bySlug: Record<string, number>; storeTotal: number } {
  const bySlug: Record<string, number> = {};
  for (const c of categories) {
    bySlug[c.slug] = allProducts.filter((p) => p.categorySlug === c.slug)
      .length;
  }
  return { bySlug, storeTotal: allProducts.length };
}
