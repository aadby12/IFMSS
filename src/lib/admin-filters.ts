import type { InquiryStatus } from "@/lib/supabase/database.types";

export type StatusFilter = InquiryStatus | "all";

export function parseStatusFilter(
  value: string | string[] | undefined,
): StatusFilter {
  const v = Array.isArray(value) ? value[0] : value;
  if (v === "new" || v === "contacted" || v === "closed") return v;
  return "all";
}

export function parseSearchQuery(
  value: string | string[] | undefined,
): string {
  const v = Array.isArray(value) ? value[0] : value;
  if (typeof v !== "string") return "";
  return v.trim().slice(0, 120);
}
