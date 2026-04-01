"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { mapProductJoinRow } from "@/lib/shop/map-product";
import type { Product } from "@/lib/products";

const MAX_SLUGS = 60;

/**
 * Resolves wishlist slugs (from localStorage on the client) to active catalog rows.
 */
export async function fetchWishlistProductsBySlugs(
  slugs: string[],
): Promise<Product[]> {
  const unique = [
    ...new Set(
      slugs.filter(
        (s) => typeof s === "string" && s.length > 0 && s.length <= 120,
      ),
    ),
  ].slice(0, MAX_SLUGS);

  if (unique.length === 0) return [];

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("products")
    .select(
      "id, slug, name, summary, description, price_ghs, price_label, badge, product_categories!inner(slug)",
    )
    .in("slug", unique)
    .eq("is_active", true);

  if (error) {
    console.error("[wishlist] fetch by slugs:", error.message);
    return [];
  }

  const mapped = new Map<string, Product>();
  for (const row of data ?? []) {
    const p = mapProductJoinRow(row as Parameters<typeof mapProductJoinRow>[0]);
    if (p) mapped.set(p.slug, p);
  }

  return unique
    .map((slug) => mapped.get(slug))
    .filter((p): p is Product => p != null);
}
