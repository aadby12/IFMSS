import "server-only";

import { getSupabaseAdmin } from "@/lib/supabase/admin";
import type { HeroBlock, ServicesHeroBlock } from "@/lib/cms/types";
import { getCmsHomeHero, getCmsServicesHero, listCmsMediaAssets } from "@/lib/cms/queries";
import { hero } from "@/lib/homepage-content";
import { marketingImages } from "@/lib/marketing-images";

export async function getAdminHomeHeroBlock(): Promise<HeroBlock> {
  return getCmsHomeHero({
    eyebrow: "Imperial Facilities Management",
    headline: hero.headline,
    description:
      "Integrated facilities services with dependable teams, transparent reporting, and measurable outcomes.",
    primaryCtaLabel: "Request a Quote",
    primaryCtaHref: "/contact#request-quote",
    secondaryCtaLabel: "Explore services",
    secondaryCtaHref: "/services",
    sliderImages: [
      marketingImages.hero,
      marketingImages.cleaning,
      marketingImages.teamTrust,
    ],
  });
}

export async function getAdminServicesHeroBlock(): Promise<ServicesHeroBlock> {
  return getCmsServicesHero({
    eyebrow: "What we deliver",
    title: "Facilities management services",
    description:
      "Integrated scopes or standalone streams — each service is structured with clear SLAs, supervision, and reporting so your sites stay predictable.",
    heroImageSrc: "/images/01-hero-fm-team-ghana.png",
    heroImageAlt:
      "IFMSS teams delivering facilities services at a modern commercial site.",
  });
}

export async function getAdminMediaAssets() {
  return listCmsMediaAssets();
}

export type AdminCategoryCmsRow = {
  id: string;
  name: string;
  slug: string;
  sort_order: number;
  short_blurb: string;
  hero_image_url: string | null;
  is_active: boolean;
};

export async function listAdminCategoryCmsRows(): Promise<AdminCategoryCmsRow[]> {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("product_categories")
      .select("id, name, slug, sort_order, short_blurb, hero_image_url, is_active")
      .order("sort_order", { ascending: true });
    if (error || !data) return [];
    return data as AdminCategoryCmsRow[];
  } catch {
    return [];
  }
}

