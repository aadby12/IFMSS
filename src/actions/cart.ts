"use server";

import { recordAnalyticsEvent } from "@/lib/analytics/record-event";
import type { CartLine } from "@/lib/cart-types";
import {
  addCartLineForSession,
  fetchCartLinesForSession,
  removeCartLineForSession,
  setCartLineQuantityForSession,
} from "@/lib/shop/cart-server";
import { getOrCreateCartSessionKey } from "@/lib/shop/cart-session";

export type CartStateResult =
  | { ok: true; lines: CartLine[] }
  | { ok: false; lines: CartLine[]; error?: string };

async function withSession<T>(
  fn: (sessionKey: string) => Promise<T>,
): Promise<T | null> {
  const key = await getOrCreateCartSessionKey();
  if (!key) return null;
  return fn(key);
}

export async function loadCartAction(): Promise<CartStateResult> {
  const key = await getOrCreateCartSessionKey();
  if (!key) {
    return { ok: false, lines: [], error: "Cart unavailable" };
  }
  const lines = await fetchCartLinesForSession(key);
  return { ok: true, lines };
}

export async function addToCartAction(input: {
  slug: string;
  quantity?: number;
}): Promise<CartStateResult> {
  const qty = input.quantity ?? 1;
  const result = await withSession((key) =>
    addCartLineForSession(key, input.slug, qty),
  );
  if (result === null) {
    return { ok: false, lines: [], error: "Cart unavailable" };
  }
  if (!result.ok) {
    const key = await getOrCreateCartSessionKey();
    const lines = key ? await fetchCartLinesForSession(key) : [];
    return { ok: false, lines, error: result.error };
  }
  await recordAnalyticsEvent("add_to_cart");
  const key = await getOrCreateCartSessionKey();
  const lines = key ? await fetchCartLinesForSession(key) : [];
  return { ok: true, lines };
}

export async function setCartQuantityAction(input: {
  slug: string;
  quantity: number;
}): Promise<CartStateResult> {
  const result = await withSession((key) =>
    setCartLineQuantityForSession(key, input.slug, input.quantity),
  );
  if (result === null) {
    return { ok: false, lines: [], error: "Cart unavailable" };
  }
  if (!result.ok) {
    const key = await getOrCreateCartSessionKey();
    const lines = key ? await fetchCartLinesForSession(key) : [];
    return { ok: false, lines, error: result.error };
  }
  const key = await getOrCreateCartSessionKey();
  const lines = key ? await fetchCartLinesForSession(key) : [];
  return { ok: true, lines };
}

export async function removeCartLineAction(slug: string): Promise<CartStateResult> {
  const result = await withSession((key) =>
    removeCartLineForSession(key, slug),
  );
  if (result === null) {
    return { ok: false, lines: [], error: "Cart unavailable" };
  }
  const key = await getOrCreateCartSessionKey();
  const lines = key ? await fetchCartLinesForSession(key) : [];
  return { ok: result.ok, lines, error: result.error };
}

export async function clearCartAction(): Promise<CartStateResult> {
  const key = await getOrCreateCartSessionKey();
  if (!key) {
    return { ok: false, lines: [], error: "Cart unavailable" };
  }
  try {
    const { getSupabaseAdmin } = await import("@/lib/supabase/admin");
    const admin = getSupabaseAdmin();
    const { data: cart } = await admin
      .from("shopping_carts")
      .select("id")
      .eq("session_key", key)
      .maybeSingle();
    if (cart) {
      await admin.from("shopping_cart_items").delete().eq("cart_id", cart.id);
    }
  } catch (e) {
    console.error("[cart] clearCartAction:", e);
    return { ok: false, lines: [], error: "Could not clear cart" };
  }
  return { ok: true, lines: [] };
}
