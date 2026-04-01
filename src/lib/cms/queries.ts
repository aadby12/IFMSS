import "server-only";

import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import {
  heroBlockSchema,
  servicesHeroBlockSchema,
  type HeroBlock,
  type ServicesHeroBlock,
} from "@/lib/cms/types";

async function getPublishedBlockPayload(
  pageSlug: string,
  blockKey: string,
): Promise<unknown | null> {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("cms_pages")
      .select("id")
      .eq("slug", pageSlug)
      .eq("is_active", true)
      .maybeSingle();
    if (error || !data) return null;

    const { data: block, error: blockErr } = await supabase
      .from("cms_page_blocks")
      .select("payload_json")
      .eq("page_id", data.id)
      .eq("block_key", blockKey)
      .eq("is_published", true)
      .maybeSingle();
    if (blockErr || !block) return null;
    return block.payload_json;
  } catch {
    return null;
  }
}

function parseWithFallback<T>(
  schema: z.ZodType<T>,
  raw: unknown,
  fallback: T,
): T {
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return fallback;
  return parsed.data;
}

export async function getCmsHomeHero(
  fallback: HeroBlock,
): Promise<HeroBlock> {
  const raw = await getPublishedBlockPayload("home", "hero");
  if (!raw) return fallback;
  return parseWithFallback(heroBlockSchema, raw, fallback);
}

export async function getCmsServicesHero(
  fallback: ServicesHeroBlock,
): Promise<ServicesHeroBlock> {
  const raw = await getPublishedBlockPayload("services", "hero");
  if (!raw) return fallback;
  return parseWithFallback(servicesHeroBlockSchema, raw, fallback);
}

export type CmsMediaAsset = {
  id: string;
  title: string;
  alt_text: string;
  file_url: string;
  tags: string[];
  mime_type: string | null;
  is_active: boolean;
  created_at: string;
};

export async function listCmsMediaAssets(): Promise<CmsMediaAsset[]> {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("media_assets")
      .select("id, title, alt_text, file_url, tags, mime_type, is_active, created_at")
      .order("created_at", { ascending: false });
    if (error || !data) return [];
    return data;
  } catch {
    return [];
  }
}

