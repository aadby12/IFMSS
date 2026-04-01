import "server-only";

import { getSupabaseAdmin } from "@/lib/supabase/admin";
import type { Database, OrderStatus } from "@/lib/supabase/database.types";

type ProductRow = Database["public"]["Tables"]["products"]["Row"] & {
  product_categories: { slug: string; name: string } | null;
};

export type AdminProductRow = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  is_active: boolean;
  price_label: string;
  price_ghs: string;
  badge: string | null;
  category_slug: string;
  category_name: string;
  updated_at: string;
};

function mapAdminProduct(row: ProductRow): AdminProductRow {
  const cat = row.product_categories;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    summary: row.summary,
    is_active: row.is_active,
    price_label: row.price_label,
    price_ghs: row.price_ghs,
    badge: row.badge,
    category_slug: cat?.slug ?? "",
    category_name: cat?.name ?? "",
    updated_at: row.updated_at,
  };
}

export async function listAdminProducts(): Promise<AdminProductRow[]> {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("products")
      .select("*, product_categories(slug, name)")
      .order("updated_at", { ascending: false });

    if (error) {
      console.error("[admin-shop] list products:", error.message);
      return [];
    }
    return (data ?? []).map((r) => mapAdminProduct(r as ProductRow));
  } catch (e) {
    console.error("[admin-shop] list products:", e);
    return [];
  }
}

export async function getAdminProductById(
  id: string,
): Promise<ProductRow | null> {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("products")
      .select("*, product_categories(slug, name)")
      .eq("id", id)
      .maybeSingle();

    if (error) {
      console.error("[admin-shop] get product:", error.message);
      return null;
    }
    return data as ProductRow | null;
  } catch (e) {
    console.error("[admin-shop] get product:", e);
    return null;
  }
}

export type AdminOrderRow = Database["public"]["Tables"]["orders"]["Row"];

export async function listAdminOrders(): Promise<AdminOrderRow[]> {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[admin-shop] list orders:", error.message);
      return [];
    }
    return data ?? [];
  } catch (e) {
    console.error("[admin-shop] list orders:", e);
    return [];
  }
}

export type AdminOrderItemRow =
  Database["public"]["Tables"]["order_items"]["Row"];
export type AdminOrderActivityRow =
  Database["public"]["Tables"]["order_activity_log"]["Row"];

export async function getAdminOrderWithItems(orderId: string): Promise<{
  order: AdminOrderRow | null;
  items: AdminOrderItemRow[];
  activity: AdminOrderActivityRow[];
}> {
  try {
    const supabase = getSupabaseAdmin();
    const { data: order, error: oErr } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .maybeSingle();

    if (oErr) {
      console.error("[admin-shop] get order:", oErr.message);
      return { order: null, items: [], activity: [] };
    }
    if (!order) return { order: null, items: [], activity: [] };

    const { data: items, error: iErr } = await supabase
      .from("order_items")
      .select("*")
      .eq("order_id", orderId)
      .order("created_at", { ascending: true });

    if (iErr) {
      console.error("[admin-shop] order items:", iErr.message);
      return { order, items: [], activity: [] };
    }

    const { data: activity, error: aErr } = await supabase
      .from("order_activity_log")
      .select("*")
      .eq("order_id", orderId)
      .order("created_at", { ascending: false });

    if (aErr) {
      console.error("[admin-shop] order activity:", aErr.message);
      return { order, items: items ?? [], activity: [] };
    }

    return { order, items: items ?? [], activity: activity ?? [] };
  } catch (e) {
    console.error("[admin-shop] get order with items:", e);
    return { order: null, items: [], activity: [] };
  }
}

export async function listCategoryOptionsForAdmin(): Promise<
  { id: string; slug: string; name: string }[]
> {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("product_categories")
      .select("id, slug, name")
      .order("sort_order", { ascending: true });

    if (error) {
      console.error("[admin-shop] categories:", error.message);
      return [];
    }
    return data ?? [];
  } catch (e) {
    console.error("[admin-shop] categories:", e);
    return [];
  }
}

export async function countOrdersByStatus(
  status: OrderStatus,
): Promise<number> {
  try {
    const supabase = getSupabaseAdmin();
    const { count, error } = await supabase
      .from("orders")
      .select("*", { count: "exact", head: true })
      .eq("status", status);

    if (error) return 0;
    return count ?? 0;
  } catch {
    return 0;
  }
}
