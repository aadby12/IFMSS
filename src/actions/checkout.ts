"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { recordAnalyticsEvent } from "@/lib/analytics/record-event";
import {
  initializePaystackTransaction,
  verifyPaystackTransaction,
} from "@/lib/payments/paystack";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { getOrCreateCartSessionKey } from "@/lib/shop/cart-session";

const checkoutSchema = z.object({
  customerName: z.string().trim().min(1).max(200),
  customerEmail: z.string().trim().email().max(320),
  customerPhone: z.string().trim().max(40).optional(),
  notes: z.string().trim().max(2000).optional(),
});

export type CheckoutActionResult =
  | { ok: true; orderId: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

export async function placeOrderAction(
  input: unknown,
): Promise<CheckoutActionResult> {
  const parsed = checkoutSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please check the form.",
      fieldErrors: Object.fromEntries(
        parsed.error.issues.map((i) => [
          String(i.path[0] ?? "form"),
          i.message,
        ]),
      ),
    };
  }

  const sessionKey = await getOrCreateCartSessionKey();
  if (!sessionKey) {
    return { ok: false, error: "Cart is unavailable. Please try again later." };
  }

  await recordAnalyticsEvent("begin_checkout");

  try {
    const supabase = getSupabaseAdmin();
    const { data: orderId, error } = await supabase.rpc("create_shop_order", {
      p_session_key: sessionKey,
      p_customer_name: parsed.data.customerName,
      p_customer_email: parsed.data.customerEmail,
      p_customer_phone: parsed.data.customerPhone ?? "",
      p_notes: parsed.data.notes ?? "",
    });

    if (error) {
      console.error("[checkout] rpc:", error.message);
      const msg =
        error.message.includes("empty cart") || error.message.includes("cart")
          ? "Your cart is empty or products are no longer available."
          : "We could not place the order. Please try again.";
      return { ok: false, error: msg };
    }

    if (!orderId || typeof orderId !== "string") {
      return { ok: false, error: "Unexpected response from server." };
    }

    await recordAnalyticsEvent("order_placed");
    revalidatePath("/admin");
    revalidatePath("/admin/orders");
    revalidatePath("/shop");

    return { ok: true, orderId };
  } catch (e) {
    console.error("[checkout] placeOrderAction:", e);
    return {
      ok: false,
      error:
        "Checkout is not configured or the server is unavailable. Check Supabase migrations and env keys.",
    };
  }
}

export type PaystackInitResult =
  | { ok: true; checkoutUrl: string; orderId: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

function buildPaystackReference(orderId: string): string {
  const compact = orderId.replace(/-/g, "").slice(0, 24);
  return `ifmss_${compact}_${Date.now().toString(36)}`;
}

async function createPendingPaymentOrder(params: {
  sessionKey: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  notes?: string;
}) {
  const supabase = getSupabaseAdmin();

  const { data: cart, error: cartErr } = await supabase
    .from("shopping_carts")
    .select("id")
    .eq("session_key", params.sessionKey)
    .maybeSingle();

  if (cartErr || !cart) {
    return { ok: false as const, error: "Your cart is empty or products are no longer available." };
  }

  const { data: cartItems, error: itemsErr } = await supabase
    .from("shopping_cart_items")
    .select("quantity, product_id, products(id, slug, name, price_ghs, is_active)")
    .eq("cart_id", cart.id);

  if (itemsErr) {
    console.error("[checkout] load cart items:", itemsErr.message);
    return { ok: false as const, error: "Could not load cart for payment." };
  }

  const activeItems = (cartItems ?? []).flatMap((row) => {
    const product = Array.isArray(row.products) ? row.products[0] : row.products;
    if (!product || !product.is_active) return [];
    const unitPrice = Number(product.price_ghs);
    if (!Number.isFinite(unitPrice) || unitPrice <= 0) return [];
    return [
      {
        productId: product.id,
        productSlug: product.slug,
        productName: product.name,
        unitPrice,
        quantity: row.quantity,
      },
    ];
  });

  if (activeItems.length === 0) {
    return { ok: false as const, error: "Your cart is empty or products are no longer available." };
  }

  const total = activeItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );

  const { data: order, error: orderErr } = await supabase
    .from("orders")
    .insert({
      customer_name: params.customerName,
      customer_email: params.customerEmail,
      customer_phone: params.customerPhone?.trim() || null,
      notes: params.notes?.trim() || null,
      total_ghs: total,
      status: "pending",
      cart_session_key: params.sessionKey,
    })
    .select("id, total_ghs, customer_email")
    .single();

  if (orderErr || !order) {
    console.error("[checkout] create payment order:", orderErr?.message);
    return { ok: false as const, error: "Could not initialize checkout." };
  }

  const { error: orderItemsErr } = await supabase.from("order_items").insert(
    activeItems.map((item) => ({
      order_id: order.id,
      product_id: item.productId,
      product_slug: item.productSlug,
      product_name: item.productName,
      unit_price_ghs: item.unitPrice,
      quantity: item.quantity,
    })),
  );

  if (orderItemsErr) {
    console.error("[checkout] create payment order items:", orderItemsErr.message);
    await supabase.from("orders").delete().eq("id", order.id);
    return { ok: false as const, error: "Could not initialize checkout." };
  }

  return {
    ok: true as const,
    order,
    cartId: cart.id,
  };
}

export async function startPaystackCheckoutAction(
  input: unknown,
): Promise<PaystackInitResult> {
  const parsed = checkoutSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please check the form.",
      fieldErrors: Object.fromEntries(
        parsed.error.issues.map((i) => [
          String(i.path[0] ?? "form"),
          i.message,
        ]),
      ),
    };
  }

  const siteUrlRaw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  const siteUrl = siteUrlRaw.replace(/\/+$/, "");

  const sessionKey = await getOrCreateCartSessionKey();
  if (!sessionKey) {
    return { ok: false, error: "Cart is unavailable. Please try again later." };
  }

  await recordAnalyticsEvent("begin_checkout");

  try {
    const supabase = getSupabaseAdmin();
    const draft = await createPendingPaymentOrder({
      sessionKey,
      customerName: parsed.data.customerName,
      customerEmail: parsed.data.customerEmail,
      customerPhone: parsed.data.customerPhone,
      notes: parsed.data.notes,
    });
    if (!draft.ok) {
      return { ok: false, error: draft.error };
    }

    const order = draft.order;

    const amountKobo = Math.max(0, Math.round(Number(order.total_ghs) * 100));
    if (!Number.isFinite(amountKobo) || amountKobo <= 0) {
      await supabase.from("orders").delete().eq("id", order.id);
      return { ok: false, error: "Invalid order amount for payment." };
    }

    const reference = buildPaystackReference(order.id);
    const callbackUrl = `${siteUrl}/shop/checkout/paystack/callback`;
    const init = await initializePaystackTransaction({
      email: order.customer_email,
      amountKobo,
      reference,
      callbackUrl,
      metadata: { order_id: order.id },
      channels: ["mobile_money", "card"],
    });
    if (!init.ok) {
      const { error: failErr } = await supabase
        .from("orders")
        .update({ payment_status: "failed" })
        .eq("id", order.id);
      if (failErr) {
        console.error("[checkout] mark payment failed:", failErr.message);
      }
      return { ok: false, error: init.error };
    }

    const { error: updErr } = await supabase
      .from("orders")
      .update({
        payment_provider: "paystack",
        payment_reference: reference,
        payment_status: "initiated",
      })
      .eq("id", order.id);
    if (updErr) {
      console.error("[checkout] set payment metadata:", updErr.message);
      return {
        ok: false,
        error:
          "Checkout started but payment metadata could not be saved. Run latest migrations (009).",
      };
    }

    const { error: clearErr } = await supabase
      .from("shopping_cart_items")
      .delete()
      .eq("cart_id", draft.cartId);
    if (clearErr) {
      console.error("[checkout] clear cart after pay init:", clearErr.message);
    }

    return { ok: true, checkoutUrl: init.authorizationUrl, orderId: order.id };
  } catch (e) {
    console.error("[checkout] startPaystackCheckoutAction:", e);
    return { ok: false, error: "Could not start Paystack checkout." };
  }
}

async function verifyPaystackPayment(
  reference: string,
  options?: { revalidate?: boolean },
): Promise<{ ok: boolean; status: "paid" | "failed"; orderId?: string; error?: string }> {
  const trimmed = reference.trim();
  if (!trimmed) return { ok: false, status: "failed", error: "Missing reference" };

  const verify = await verifyPaystackTransaction(trimmed);
  if (!verify.ok) return { ok: false, status: "failed", error: verify.error };

  const supabase = getSupabaseAdmin();
  const { data: order } = await supabase
    .from("orders")
    .select("id, payment_status")
    .eq("payment_reference", verify.reference)
    .maybeSingle();

  if (!order) {
    return { ok: false, status: "failed", error: "Order not found for payment reference." };
  }

  if (verify.status === "success") {
    const { error: paidErr } = await supabase
      .from("orders")
      .update({
        payment_status: "paid",
        status: "confirmed",
        paid_at: verify.paidAt ?? new Date().toISOString(),
      })
      .eq("id", order.id);
    if (paidErr) {
      console.error("[checkout] mark paid:", paidErr.message);
      return {
        ok: false,
        status: "failed",
        orderId: order.id,
        error: "Payment verified but order update failed. Run migration 009/008.",
      };
    }
    const { error: logErr } = await supabase.from("order_activity_log").insert({
      order_id: order.id,
      actor: "paystack",
      action_type: "payment:paid",
      note: `Paystack reference ${verify.reference}`,
    });
    if (logErr) {
      console.error("[checkout] log paid activity:", logErr.message);
    }
    await recordAnalyticsEvent("order_placed");
    if (options?.revalidate !== false) {
      revalidatePath("/admin");
      revalidatePath("/admin/orders");
      revalidatePath(`/admin/orders/${order.id}`);
    }
    return { ok: true, status: "paid", orderId: order.id };
  }

  const { error: failedErr } = await supabase
    .from("orders")
    .update({ payment_status: "failed" })
    .eq("id", order.id);
  if (failedErr) {
    console.error("[checkout] mark failed:", failedErr.message);
  }
  const { error: failLogErr } = await supabase.from("order_activity_log").insert({
    order_id: order.id,
    actor: "paystack",
    action_type: "payment:failed",
    note: `Paystack status ${verify.status}; ref ${verify.reference}`,
  });
  if (failLogErr) {
    console.error("[checkout] log failed activity:", failLogErr.message);
  }
  return { ok: false, status: "failed", orderId: order.id, error: "Payment not completed." };
}

export async function verifyPaystackPaymentAction(
  reference: string,
): Promise<{ ok: boolean; status: "paid" | "failed"; orderId?: string; error?: string }> {
  return verifyPaystackPayment(reference, { revalidate: true });
}

export async function verifyPaystackPaymentForRender(
  reference: string,
): Promise<{ ok: boolean; status: "paid" | "failed"; orderId?: string; error?: string }> {
  return verifyPaystackPayment(reference, { revalidate: false });
}
