import type { InquiryStatus } from "@/lib/supabase/database.types";

const styles: Record<InquiryStatus, string> = {
  new: "bg-amber-100 text-amber-900 ring-amber-200",
  contacted: "bg-sky-100 text-sky-900 ring-sky-200",
  closed: "bg-slate-200 text-slate-800 ring-slate-300",
};

export function StatusBadge({ status }: { status: InquiryStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${styles[status]}`}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
