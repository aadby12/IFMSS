import "server-only";

import { getSupabaseAdmin } from "@/lib/supabase/admin";
import type { CartLine } from "@/lib/cart-types";

type CartItemRow = {
  quantity: number;
  products: {
    slug: string;
    name: string;
    price_ghs: string | number;
    price_label: string;
    is_active: boolean;
    image_url?: string | null;
  } | null;
};

export async function fetchCartLinesForSession(
  sessionKey: string,
): Promise<CartLine[]> {
  let admin;
  try {
    admin = getSupabaseAdmin();
  } catch {
    return [];
  }
  const { data: cart, error: cErr } = await admin
    .from("shopping_carts")
    .select("id")
    .eq("session_key", sessionKey)
    .maybeSingle();

  if (cErr || !cart) return [];

  const { data: rows, error } = await admin
    .from("shopping_cart_items")
    .select(
      "quantity, products(slug, name, price_ghs, price_label, is_active, image_url)",
    )
    .eq("cart_id", cart.id);

  if (error) {
    console.error("[cart] fetch lines:", error.message);
    return [];
  }

  const lines: CartLine[] = [];
  for (const row of (rows ?? []) as CartItemRow[]) {
    const p = row.products;
    if (!p || !p.is_active) continue;
    const priceGHS = Number(p.price_ghs);
    if (Number.isNaN(priceGHS)) continue;
    const img = p.image_url?.trim();
    lines.push({
      slug: p.slug,
      name: p.name,
      priceGHS,
      priceLabel: p.price_label,
      quantity: row.quantity,
      imageUrl: img || undefined,
    });
  }
  return lines;
}

export async function addCartLineForSession(
  sessionKey: string,
  productSlug: string,
  quantity: number,
): Promise<{ ok: boolean; error?: string }> {
  const q = Math.max(1, Math.min(999, Math.floor(quantity)));
  let admin;
  try {
    admin = getSupabaseAdmin();
  } catch {
    return { ok: false, error: "Cart unavailable" };
  }

  const { data: cart, error: cErr } = await admin
    .from("shopping_carts")
    .select("id")
    .eq("session_key", sessionKey)
    .maybeSingle();

  if (cErr || !cart) {
    return { ok: false, error: "Cart not available" };
  }

  const { data: prod, error: pErr } = await admin
    .from("products")
    .select("id")
    .eq("slug", productSlug)
    .eq("is_active", true)
    .maybeSingle();

  if (pErr || !prod) {
    return { ok: false, error: "Product not found" };
  }

  const { data: existing } = await admin
    .from("shopping_cart_items")
    .select("id, quantity")
    .eq("cart_id", cart.id)
    .eq("product_id", prod.id)
    .maybeSingle();

  if (existing) {
    const nextQty = Math.min(999, existing.quantity + q);
    const { error: uErr } = await admin
      .from("shopping_cart_items")
      .update({ quantity: nextQty })
      .eq("id", existing.id);
    if (uErr) return { ok: false, error: uErr.message };
  } else {
    const { error: iErr } = await admin.from("shopping_cart_items").insert({
      cart_id: cart.id,
      product_id: prod.id,
      quantity: q,
    });
    if (iErr) return { ok: false, error: iErr.message };
  }

  return { ok: true };
}

export async function setCartLineQuantityForSession(
  sessionKey: string,
  productSlug: string,
  quantity: number,
): Promise<{ ok: boolean; error?: string }> {
  let admin;
  try {
    admin = getSupabaseAdmin();
  } catch {
    return { ok: false, error: "Cart unavailable" };
  }
  const q = Math.floor(quantity);

  const { data: cart } = await admin
    .from("shopping_carts")
    .select("id")
    .eq("session_key", sessionKey)
    .maybeSingle();

  if (!cart) return { ok: false, error: "Cart not found" };

  const { data: prod } = await admin
    .from("products")
    .select("id")
    .eq("slug", productSlug)
    .eq("is_active", true)
    .maybeSingle();

  if (!prod) return { ok: false, error: "Product not found" };

  if (q < 1) {
    await admin
      .from("shopping_cart_items")
      .delete()
      .eq("cart_id", cart.id)
      .eq("product_id", prod.id);
    return { ok: true };
  }

  const capped = Math.min(999, q);
  const { error } = await admin
    .from("shopping_cart_items")
    .update({ quantity: capped })
    .eq("cart_id", cart.id)
    .eq("product_id", prod.id);

  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function removeCartLineForSession(
  sessionKey: string,
  productSlug: string,
): Promise<{ ok: boolean; error?: string }> {
  let admin;
  try {
    admin = getSupabaseAdmin();
  } catch {
    return { ok: false, error: "Cart unavailable" };
  }
  const { data: cart } = await admin
    .from("shopping_carts")
    .select("id")
    .eq("session_key", sessionKey)
    .maybeSingle();

  if (!cart) return { ok: false, error: "Cart not found" };

  const { data: prod } = await admin
    .from("products")
    .select("id")
    .eq("slug", productSlug)
    .maybeSingle();

  if (!prod) return { ok: true };

  const { error } = await admin
    .from("shopping_cart_items")
    .delete()
    .eq("cart_id", cart.id)
    .eq("product_id", prod.id);

  if (error) return { ok: false, error: error.message };
  return { ok: true };
}
