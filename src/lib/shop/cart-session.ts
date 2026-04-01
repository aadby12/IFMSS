import "server-only";

import { cookies } from "next/headers";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

export const CART_COOKIE = "ifmss_cart_session";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Ensures a shopping_carts row exists and sets the session cookie.
 * Returns null if Supabase service role is not configured or DB fails.
 */
export async function getOrCreateCartSessionKey(): Promise<string | null> {
  const jar = await cookies();
  let key = jar.get(CART_COOKIE)?.value?.trim() ?? "";
  if (!UUID_RE.test(key)) {
    key = crypto.randomUUID();
  }

  try {
    const admin = getSupabaseAdmin();
    const { data: row } = await admin
      .from("shopping_carts")
      .select("id")
      .eq("session_key", key)
      .maybeSingle();

    if (!row) {
      const { error } = await admin
        .from("shopping_carts")
        .upsert({ session_key: key }, { onConflict: "session_key", ignoreDuplicates: true });
      if (error) {
        console.error("[cart] create session:", error.message);
        return null;
      }
    }
  } catch (e) {
    console.error("[cart] getOrCreateCartSessionKey:", e);
    return null;
  }

  jar.set(CART_COOKIE, key, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 400,
    secure: process.env.NODE_ENV === "production",
  });

  return key;
}
