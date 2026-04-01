import type { Category, Product, ProductBadge } from "@/lib/products";

type CategoryRow = {
  id: string;
  slug: string;
  name: string;
  description: string;
  sort_order: number;
};

export function mapCategoryRow(row: CategoryRow): Category {
  return {
    slug: row.slug,
    name: row.name,
    description: row.description ?? "",
  };
}

type ProductJoinRow = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  price_ghs: string | number;
  price_label: string;
  badge: string | null;
  image_url?: string | null;
  product_categories:
    | { slug: string }
    | { slug: string }[]
    | null;
};

function categorySlugFromJoin(row: ProductJoinRow): string {
  const c = row.product_categories;
  if (!c) return "";
  if (Array.isArray(c)) return c[0]?.slug ?? "";
  return c.slug;
}

export function mapProductJoinRow(row: ProductJoinRow): Product | null {
  const categorySlug = categorySlugFromJoin(row);
  if (!categorySlug) return null;
  const priceGHS = Number(row.price_ghs);
  if (Number.isNaN(priceGHS)) return null;
  const badge =
    row.badge === "New" || row.badge === "Popular"
      ? (row.badge as ProductBadge)
      : undefined;
  const imageRaw = row.image_url?.trim();
  return {
    slug: row.slug,
    categorySlug,
    name: row.name,
    summary: row.summary,
    description: row.description,
    priceLabel: row.price_label,
    priceGHS,
    badge,
    imageUrl: imageRaw || undefined,
  };
}
