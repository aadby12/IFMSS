"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminUser } from "@/lib/admin-auth";
import { heroBlockSchema, servicesHeroBlockSchema } from "@/lib/cms/types";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

const mediaAssetSchema = z.object({
  title: z.string().min(2).max(120),
  altText: z.string().max(240).default(""),
  fileUrl: z.string().url(),
  mimeType: z.string().max(80).optional(),
  tagsCsv: z.string().max(500).optional(),
});

const categoryUpdateSchema = z.object({
  id: z.string().uuid(),
  shortBlurb: z.string().max(240).default(""),
  heroImageUrl: z.union([z.string().url(), z.literal(""), z.undefined()]),
  isActive: z.boolean(),
});

type CmsActionResult = { ok: true } | { ok: false; error: string };

async function requireAdmin(): Promise<{ ok: true } | { ok: false; error: string }> {
  const user = await getAdminUser();
  if (!user) return { ok: false, error: "Unauthorized" };
  return { ok: true };
}

async function upsertBlock(
  pageSlug: "home" | "services",
  blockKey: "hero",
  blockType: "home_hero" | "services_hero",
  payload: unknown,
): Promise<CmsActionResult> {
  try {
    const supabase = getSupabaseAdmin();
    const { data: page, error: pErr } = await supabase
      .from("cms_pages")
      .select("id")
      .eq("slug", pageSlug)
      .maybeSingle();
    if (pErr || !page) return { ok: false, error: "CMS page not found" };

    const now = new Date().toISOString();
    const { error } = await supabase.from("cms_page_blocks").upsert(
      {
        page_id: page.id,
        block_key: blockKey,
        block_type: blockType,
        payload_json: payload,
        is_published: true,
        published_at: now,
        updated_at: now,
      },
      { onConflict: "page_id,block_key" },
    );
    if (error) {
      console.error("[cms] upsert block:", error.message);
      return { ok: false, error: "Failed to save block" };
    }
    return { ok: true };
  } catch (e) {
    console.error("[cms] upsert block:", e);
    return { ok: false, error: "Failed to save block" };
  }
}

export async function saveHomeHeroBlock(input: unknown): Promise<CmsActionResult> {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;
  const parsed = heroBlockSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid hero payload" };
  const payload = parsed.data;
  const shouldPublish =
    typeof input === "object" &&
    input !== null &&
    "publish" in input &&
    (input as { publish?: unknown }).publish === false
      ? false
      : true;
  const res = await upsertBlock(
    "home",
    "hero",
    "home_hero",
    payload,
  );
  if (!res.ok) return res;
  if (!shouldPublish) {
    const supabase = getSupabaseAdmin();
    const { data: page } = await supabase
      .from("cms_pages")
      .select("id")
      .eq("slug", "home")
      .maybeSingle();
    if (page) {
      await supabase
        .from("cms_page_blocks")
        .update({ is_published: false, published_at: null })
        .eq("page_id", page.id)
        .eq("block_key", "hero");
    }
  }
  revalidatePath("/");
  revalidatePath("/admin/content/home");
  return { ok: true };
}

export async function saveServicesHeroBlock(input: unknown): Promise<CmsActionResult> {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;
  const parsed = servicesHeroBlockSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid services hero payload" };
  const payload = parsed.data;
  const shouldPublish =
    typeof input === "object" &&
    input !== null &&
    "publish" in input &&
    (input as { publish?: unknown }).publish === false
      ? false
      : true;
  const res = await upsertBlock("services", "hero", "services_hero", payload);
  if (!res.ok) return res;
  if (!shouldPublish) {
    const supabase = getSupabaseAdmin();
    const { data: page } = await supabase
      .from("cms_pages")
      .select("id")
      .eq("slug", "services")
      .maybeSingle();
    if (page) {
      await supabase
        .from("cms_page_blocks")
        .update({ is_published: false, published_at: null })
        .eq("page_id", page.id)
        .eq("block_key", "hero");
    }
  }
  revalidatePath("/services");
  revalidatePath("/admin/content/services");
  return { ok: true };
}

export async function createMediaAsset(input: unknown): Promise<CmsActionResult> {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;
  const parsed = mediaAssetSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid media input" };
  const tags = (parsed.data.tagsCsv ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("media_assets").insert({
      title: parsed.data.title,
      alt_text: parsed.data.altText,
      file_url: parsed.data.fileUrl,
      mime_type: parsed.data.mimeType ?? null,
      tags,
      is_active: true,
    });
    if (error) {
      console.error("[cms] create media:", error.message);
      return { ok: false, error: "Failed to create media asset" };
    }
    revalidatePath("/admin/media");
    return { ok: true };
  } catch {
    return { ok: false, error: "Failed to create media asset" };
  }
}

export async function updateCategoryCmsFields(input: unknown): Promise<CmsActionResult> {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;
  const parsed = categoryUpdateSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid category input" };
  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase
      .from("product_categories")
      .update({
        short_blurb: parsed.data.shortBlurb,
        hero_image_url: parsed.data.heroImageUrl || null,
        is_active: parsed.data.isActive,
      })
      .eq("id", parsed.data.id);
    if (error) {
      console.error("[cms] update category:", error.message);
      return { ok: false, error: "Failed to update category" };
    }
    revalidatePath("/admin/categories");
    revalidatePath("/shop");
    return { ok: true };
  } catch {
    return { ok: false, error: "Failed to update category" };
  }
}

