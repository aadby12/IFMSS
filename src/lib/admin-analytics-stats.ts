import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getAllServices } from "@/lib/services";

export async function getPageVisitCount(): Promise<number> {
  const supabase = await createSupabaseServerClient();
  const { count, error } = await supabase
    .from("analytics_events")
    .select("*", { count: "exact", head: true })
    .eq("event_type", "page_visit");
  if (error) return 0;
  return count ?? 0;
}

export async function getUniqueVisitorCount(): Promise<number> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("analytics_events")
    .select("visitor_token")
    .eq("event_type", "page_visit")
    .not("visitor_token", "is", null);

  if (error || !data) return 0;
  const uniq = new Set<string>();
  for (const row of data) {
    const token = row.visitor_token?.trim();
    if (token) uniq.add(token);
  }
  return uniq.size;
}

export async function getTotalInquiriesCount(): Promise<number> {
  const supabase = await createSupabaseServerClient();
  const { count, error } = await supabase
    .from("inquiries")
    .select("*", { count: "exact", head: true });
  if (error) return 0;
  return count ?? 0;
}

function serviceLabelForSlug(slug: string): string {
  if (slug === "multiple") return "Multiple services";
  if (slug === "unsure") return "Not sure yet — advise me";
  const s = getAllServices().find((x) => x.slug === slug);
  return s?.title ?? slug.replace(/-/g, " ");
}

export type TopServiceRow = { slug: string; label: string; count: number };

export async function getTopRequestedServices(
  limit = 8,
): Promise<TopServiceRow[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("quote_requests")
    .select("service_slug");
  if (error || !data) return [];

  const map = new Map<string, number>();
  for (const row of data) {
    const slug = row.service_slug;
    map.set(slug, (map.get(slug) ?? 0) + 1);
  }

  return Array.from(map.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([slug, count]) => ({
      slug,
      count,
      label: serviceLabelForSlug(slug),
    }));
}
