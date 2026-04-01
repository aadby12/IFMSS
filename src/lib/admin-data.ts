import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { StatusFilter } from "@/lib/admin-filters";
import type { Database } from "@/lib/supabase/database.types";

type InquiryRow = Database["public"]["Tables"]["inquiries"]["Row"];
type QuoteRow = Database["public"]["Tables"]["quote_requests"]["Row"];

function sanitizeSearchFragment(raw: string): string {
  return raw
    .replace(/%/g, "")
    .replace(/_/g, "")
    .replace(/,/g, " ")
    .trim()
    .slice(0, 80);
}

export async function listInquiries(filters: {
  status: StatusFilter;
  q: string;
}): Promise<InquiryRow[]> {
  const supabase = await createSupabaseServerClient();
  let query = supabase
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (filters.status !== "all") {
    query = query.eq("status", filters.status);
  }

  const s = sanitizeSearchFragment(filters.q);
  if (s) {
    const p = `%${s}%`;
    query = query.or(`name.ilike.${p},email.ilike.${p}`);
  }

  const { data, error } = await query;
  if (error) {
    console.error("[admin] list inquiries:", error.message);
    return [];
  }
  return data ?? [];
}

export async function listQuoteRequests(filters: {
  status: StatusFilter;
  q: string;
}): Promise<QuoteRow[]> {
  const supabase = await createSupabaseServerClient();
  let query = supabase
    .from("quote_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (filters.status !== "all") {
    query = query.eq("status", filters.status);
  }

  const s = sanitizeSearchFragment(filters.q);
  if (s) {
    const p = `%${s}%`;
    query = query.or(
      `name.ilike.${p},email.ilike.${p},location.ilike.${p},service_slug.ilike.${p}`,
    );
  }

  const { data, error } = await query;
  if (error) {
    console.error("[admin] list quotes:", error.message);
    return [];
  }
  return data ?? [];
}
