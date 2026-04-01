import Link from "next/link";
import { OrderStatusBadge } from "@/components/admin/OrderStatusBadge";
import { listAdminOrders } from "@/lib/shop/admin-data";
import { formatGHS } from "@/lib/money";

function paymentBadgeClass(paymentStatus: string | null) {
  if (paymentStatus === "paid") return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (paymentStatus === "initiated") return "bg-amber-50 text-amber-700 border-amber-200";
  if (paymentStatus === "failed") return "bg-red-50 text-red-700 border-red-200";
  return "bg-slate-100 text-slate-700 border-slate-200";
}

function paymentLabel(paymentStatus: string | null, provider: string | null) {
  if (paymentStatus === "paid") return provider === "paystack" ? "Paid (Paystack)" : "Paid";
  if (paymentStatus === "initiated") return "Awaiting payment";
  if (paymentStatus === "failed") return "Payment failed";
  return "Unpaid";
}

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default async function AdminOrdersPage() {
  const rows = await listAdminOrders();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Orders
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Shop checkout records ({rows.length} total).
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[940px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-background/80">
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Placed
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Customer
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Email
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Total
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Status
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Payment
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  View
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-muted-foreground"
                  >
                    No orders yet.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id} className="align-top hover:bg-background/50">
                    <td className="whitespace-nowrap px-3 py-3 text-muted-foreground sm:px-4">
                      {formatDate(row.created_at)}
                    </td>
                    <td className="px-3 py-3 font-medium text-foreground sm:px-4">
                      {row.customer_name}
                    </td>
                    <td className="max-w-[12rem] truncate px-3 py-3 sm:px-4">
                      <a
                        href={`mailto:${row.customer_email}`}
                        className="text-brand hover:underline"
                      >
                        {row.customer_email}
                      </a>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 font-semibold tabular-nums sm:px-4">
                      {formatGHS(Number(row.total_ghs))}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      <OrderStatusBadge status={row.status} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${paymentBadgeClass(
                          row.payment_status,
                        )}`}
                      >
                        {paymentLabel(row.payment_status, row.payment_provider)}
                      </span>
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      <Link
                        href={`/admin/orders/${row.id}`}
                        className="font-semibold text-brand hover:underline"
                      >
                        Details
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
