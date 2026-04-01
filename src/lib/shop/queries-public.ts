import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { mapCategoryRow, mapProductJoinRow } from "@/lib/shop/map-product";
import type { Category, Product } from "@/lib/products";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

/** Public storefront: active products only (RLS + explicit filter). */
export async function fetchShopProducts(): Promise<Product[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("products")
    .select(
      "id, slug, name, summary, description, price_ghs, price_label, badge, image_url, product_categories!inner(slug)",
    )
    .eq("is_active", true)
    .order("name");

  if (error) {
    console.error("[shop] fetchShopProducts:", error.message);
    return [];
  }

  const out: Product[] = [];
  for (const row of data ?? []) {
    const p = mapProductJoinRow(row as Parameters<typeof mapProductJoinRow>[0]);
    if (p) out.push(p);
  }
  return out;
}

export async function fetchShopCategories(): Promise<Category[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("product_categories")
    .select("id, slug, name, description, sort_order")
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("[shop] fetchShopCategories:", error.message);
    return [];
  }
  return (data ?? []).map((r) => mapCategoryRow(r));
}

export async function fetchShopProductBySlug(
  slug: string,
): Promise<Product | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("products")
    .select(
      "id, slug, name, summary, description, price_ghs, price_label, badge, image_url, product_categories!inner(slug)",
    )
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    console.error("[shop] fetchShopProductBySlug:", error.message);
    return null;
  }
  if (!data) return null;
  return mapProductJoinRow(data as Parameters<typeof mapProductJoinRow>[0]);
}

export async function fetchFeaturedShopProducts(limit = 4): Promise<Product[]> {
  const all = await fetchShopProducts();
  const popular = all.filter((p) => p.badge === "Popular");
  const rest = all.filter((p) => p.badge !== "Popular");
  return [...popular, ...rest].slice(0, limit);
}

/** Build-time / admin static params: requires service role in env. */
export async function fetchAllProductSlugs(): Promise<string[]> {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("products")
      .select("slug")
      .eq("is_active", true);
    if (error) {
      console.error("[shop] fetchAllProductSlugs:", error.message);
      return [];
    }
    return (data ?? []).map((r) => r.slug);
  } catch {
    return [];
  }
}

export async function fetchAllCategorySlugs(): Promise<string[]> {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("product_categories")
      .select("slug");
    if (error) {
      console.error("[shop] fetchAllCategorySlugs:", error.message);
      return [];
    }
    return (data ?? []).map((r) => r.slug);
  } catch {
    return [];
  }
}
