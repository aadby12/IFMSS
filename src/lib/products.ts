export type ProductBadge = "New" | "Popular";

export type Category = {
  slug: string;
  name: string;
  description: string;
};

export type Product = {
  slug: string;
  categorySlug: string;
  name: string;
  summary: string;
  description: string;
  priceLabel: string;
  priceGHS: number;
  badge?: ProductBadge;
  /** Public path (`/images/…`) or `https` URL from Supabase or CDN. */
  imageUrl?: string | null;
};

export function findCategoryBySlug(
  categories: Category[],
  slug: string,
): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export type ProductSort =
  | "featured"
  | "name-asc"
  | "name-desc"
  | "price-asc"
  | "price-desc";

export function getProductsByCategorySlug(
  products: Product[],
  categorySlug: string,
): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

function sortProducts(list: Product[], sort: ProductSort): Product[] {
  const next = [...list];
  switch (sort) {
    case "name-asc":
      return next.sort((a, b) => a.name.localeCompare(b.name));
    case "name-desc":
      return next.sort((a, b) => b.name.localeCompare(a.name));
    case "price-asc":
      return next.sort((a, b) => a.priceGHS - b.priceGHS);
    case "price-desc":
      return next.sort((a, b) => b.priceGHS - a.priceGHS);
    case "featured":
    default:
      return next.sort((a, b) => {
        const score = (p: Product) =>
          (p.badge === "Popular" ? 2 : 0) + (p.badge === "New" ? 1 : 0);
        return score(b) - score(a) || a.name.localeCompare(b.name);
      });
  }
}

export type ProductFilterInput = {
  query: string;
  categorySlug: string | "all";
  sort: ProductSort;
};

export function filterProducts(
  list: Product[],
  { query, categorySlug, sort }: ProductFilterInput,
): Product[] {
  const q = query.trim().toLowerCase();
  let filtered = list;
  if (categorySlug !== "all") {
    filtered = filtered.filter((p) => p.categorySlug === categorySlug);
  }
  if (q) {
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }
  return sortProducts(filtered, sort);
}
