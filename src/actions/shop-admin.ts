"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminUser } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

const uuid = z.string().uuid();

const productUpsertSchema = z.object({
  id: z.string().uuid().optional(),
  category_id: z.string().uuid(),
  slug: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().trim().min(1).max(200),
  summary: z.string().trim().min(1).max(600),
  description: z.string().trim().min(1).max(12000),
  price_ghs: z.number().min(0).max(99999999),
  price_label: z.string().trim().min(1).max(80),
  badge: z.enum(["New", "Popular"]).nullable().optional(),
  is_active: z.boolean().optional(),
  image_url: z.string().max(2048).optional(),
});

function normalizeProductImageUrl(
  raw: string | undefined,
):
  | { ok: true; value: string | null }
  | { ok: false; error: string } {
  if (raw === undefined) return { ok: true, value: null };
  const t = raw.trim();
  if (!t) return { ok: true, value: null };
  if (t.startsWith("/")) return { ok: true, value: t };
  if (/^https?:\/\//i.test(t)) return { ok: true, value: t };
  return {
    ok: false,
    error: "Image URL must be a path starting with / or an https URL",
  };
}

export type ShopAdminActionResult =
  | { ok: true }
  | { ok: false; error: string };

export async function saveProductAction(
  input: unknown,
): Promise<ShopAdminActionResult> {
  const user = await getAdminUser();
  if (!user) return { ok: false, error: "Unauthorized" };

  const parsed = productUpsertSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid product data" };
  }

  const d = parsed.data;
  const imgNorm = normalizeProductImageUrl(d.image_url);
  if (!imgNorm.ok) {
    return { ok: false, error: imgNorm.error };
  }
  const image_url = imgNorm.value;

  const supabase = getSupabaseAdmin();

  if (d.id) {
    const { error } = await supabase
      .from("products")
      .update({
        category_id: d.category_id,
        slug: d.slug,
        name: d.name,
        summary: d.summary,
        description: d.description,
        price_ghs: d.price_ghs,
        price_label: d.price_label,
        badge: d.badge ?? null,
        is_active: d.is_active ?? true,
        image_url,
      })
      .eq("id", d.id);

    if (error) {
      console.error("[shop-admin] update product:", error.message);
      return { ok: false, error: error.message };
    }
  } else {
    const { error } = await supabase.from("products").insert({
      category_id: d.category_id,
      slug: d.slug,
      name: d.name,
      summary: d.summary,
      description: d.description,
      price_ghs: d.price_ghs,
      price_label: d.price_label,
      badge: d.badge ?? null,
      is_active: d.is_active ?? true,
      image_url,
    });

    if (error) {
      console.error("[shop-admin] insert product:", error.message);
      return { ok: false, error: error.message };
    }
  }

  revalidatePath("/shop");
  revalidatePath("/admin/products");
  return { ok: true };
}

export async function setProductActiveAction(
  id: string,
  isActive: boolean,
): Promise<ShopAdminActionResult> {
  const user = await getAdminUser();
  if (!user) return { ok: false, error: "Unauthorized" };

  const idParsed = uuid.safeParse(id);
  if (!idParsed.success) return { ok: false, error: "Invalid id" };

  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("products")
    .update({ is_active: isActive })
    .eq("id", idParsed.data);

  if (error) {
    console.error("[shop-admin] toggle product:", error.message);
    return { ok: false, error: error.message };
  }

  revalidatePath("/shop");
  revalidatePath("/admin/products");
  return { ok: true };
}

const orderStatusSchema = z.enum([
  "pending",
  "confirmed",
  "fulfilled",
  "cancelled",
]);
const workflowPrioritySchema = z.enum(["low", "medium", "high"]);

export async function updateOrderStatusAction(
  id: string,
  status: string,
): Promise<ShopAdminActionResult> {
  const user = await getAdminUser();
  if (!user) return { ok: false, error: "Unauthorized" };

  const idParsed = uuid.safeParse(id);
  const statusParsed = orderStatusSchema.safeParse(status);
  if (!idParsed.success || !statusParsed.success) {
    return { ok: false, error: "Invalid input" };
  }

  const supabase = getSupabaseAdmin();
  const now = new Date().toISOString();
  const actor = user.email ?? user.id;
  const { error } = await supabase
    .from("orders")
    .update({
      status: statusParsed.data,
      updated_at: now,
    })
    .eq("id", idParsed.data);

  if (error) {
    console.error("[shop-admin] update order:", error.message);
    return { ok: false, error: error.message };
  }

  await supabase.from("order_activity_log").insert({
    order_id: idParsed.data,
    actor,
    action_type: `status:${statusParsed.data}`,
    note: `Order status updated to ${statusParsed.data}`,
  });

  revalidatePath("/admin");
  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${idParsed.data}`);
  return { ok: true };
}

export async function updateOrderWorkflowFieldsAction(
  id: string,
  priority: string,
  assignedTo: string,
): Promise<ShopAdminActionResult> {
  const user = await getAdminUser();
  if (!user) return { ok: false, error: "Unauthorized" };
  const idParsed = uuid.safeParse(id);
  const priorityParsed = workflowPrioritySchema.safeParse(priority);
  if (!idParsed.success || !priorityParsed.success) {
    return { ok: false, error: "Invalid input" };
  }

  const supabase = getSupabaseAdmin();
  const assignee = assignedTo.trim();
  const { error } = await supabase
    .from("orders")
    .update({
      priority: priorityParsed.data,
      assigned_to: assignee || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", idParsed.data);
  if (error) {
    console.error("[shop-admin] update order workflow:", error.message);
    return { ok: false, error: error.message };
  }

  await supabase.from("order_activity_log").insert({
    order_id: idParsed.data,
    actor: user.email ?? user.id,
    action_type: "workflow:update",
    note: `Priority=${priorityParsed.data}; Assigned=${assignee || "unassigned"}`,
  });

  revalidatePath("/admin");
  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${idParsed.data}`);
  return { ok: true };
}
