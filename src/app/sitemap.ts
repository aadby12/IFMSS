import type { MetadataRoute } from "next";
import { getServiceSlugs } from "@/lib/services";
import { getSiteUrl } from "@/lib/site-url";
import {
  fetchAllCategorySlugs,
  fetchAllProductSlugs,
} from "@/lib/shop/queries-public";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const now = new Date();

  const staticPaths = [
    "",
    "/services",
    "/contact",
    "/about",
    "/shop",
    "/shop/wishlist",
    "/privacy",
    "/terms",
  ] as const;

  const map: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: path === "" ? `${base}/` : `${base}${path}`,
    lastModified: now,
    changeFrequency:
      path === "" || path === "/shop" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : path === "/shop" ? 0.9 : 0.8,
  }));

  for (const slug of getServiceSlugs()) {
    map.push({
      url: `${base}/services/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  const [productSlugs, categorySlugs] = await Promise.all([
    fetchAllProductSlugs(),
    fetchAllCategorySlugs(),
  ]);

  for (const slug of categorySlugs) {
    map.push({
      url: `${base}/shop/category/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  for (const slug of productSlugs) {
    map.push({
      url: `${base}/shop/product/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.65,
    });
  }

  return map;
}
