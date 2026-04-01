import type { OrderStatus } from "@/lib/supabase/database.types";

const styles: Record<OrderStatus, string> = {
  pending: "bg-amber-100 text-amber-900 ring-amber-200",
  confirmed: "bg-sky-100 text-sky-900 ring-sky-200",
  fulfilled: "bg-emerald-100 text-emerald-900 ring-emerald-200",
  cancelled: "bg-slate-200 text-slate-800 ring-slate-300",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${styles[status]}`}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
