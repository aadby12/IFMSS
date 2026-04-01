import Link from "next/link";
import { OrderWorkflowFieldsEditor } from "@/components/admin/OrderWorkflowFieldsEditor";
import { notFound } from "next/navigation";
import { OrderStatusSelect } from "@/components/admin/OrderStatusSelect";
import { getAdminOrderWithItems } from "@/lib/shop/admin-data";
import { formatGHS } from "@/lib/money";

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      dateStyle: "full",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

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

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminOrderDetailPage({ params }: PageProps) {
  const { id } = await params;
  const { order, items, activity } = await getAdminOrderWithItems(id);

  if (!order) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <p className="text-sm">
        <Link
          href="/admin/orders"
          className="font-semibold text-brand hover:underline"
        >
          ← All orders
        </Link>
      </p>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Order
        </h1>
        <p className="mt-1 font-mono text-sm text-muted-foreground">
          {order.id}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {formatDate(order.created_at)}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-surface p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Workflow
        </h2>
        <div className="mt-3 space-y-4">
          <OrderStatusSelect id={order.id} status={order.status} />
          <OrderWorkflowFieldsEditor
            id={order.id}
            priority={order.priority}
            assignedTo={order.assigned_to}
          />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Payment
        </h2>
        <dl className="mt-3 space-y-2 text-sm">
          <div>
            <dt className="text-muted-foreground">Status</dt>
            <dd className="mt-1">
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${paymentBadgeClass(
                  order.payment_status,
                )}`}
              >
                {paymentLabel(order.payment_status, order.payment_provider)}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Provider</dt>
            <dd className="font-medium text-foreground">
              {order.payment_provider ?? "Not set"}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Reference</dt>
            <dd className="font-mono text-xs text-foreground">
              {order.payment_reference ?? "Not set"}
            </dd>
          </div>
          {order.paid_at ? (
            <div>
              <dt className="text-muted-foreground">Paid at</dt>
              <dd className="font-medium text-foreground">{formatDate(order.paid_at)}</dd>
            </div>
          ) : null}
        </dl>
      </div>

      <div className="rounded-xl border border-border bg-surface p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Customer
        </h2>
        <dl className="mt-3 space-y-2 text-sm">
          <div>
            <dt className="text-muted-foreground">Name</dt>
            <dd className="font-medium text-foreground">{order.customer_name}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Email</dt>
            <dd>
              <a
                href={`mailto:${order.customer_email}`}
                className="text-brand hover:underline"
              >
                {order.customer_email}
              </a>
            </dd>
          </div>
          {order.customer_phone ? (
            <div>
              <dt className="text-muted-foreground">Phone</dt>
              <dd>
                <a
                  href={`tel:${order.customer_phone.replace(/\s/g, "")}`}
                  className="text-brand hover:underline"
                >
                  {order.customer_phone}
                </a>
              </dd>
            </div>
          ) : null}
          {order.notes ? (
            <div>
              <dt className="text-muted-foreground">Notes</dt>
              <dd className="whitespace-pre-wrap text-foreground">
                {order.notes}
              </dd>
            </div>
          ) : null}
        </dl>
      </div>

      <div className="rounded-xl border border-border bg-surface p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Line items
        </h2>
        <ul className="mt-4 divide-y divide-border">
          {items.map((line) => (
            <li
              key={line.id}
              className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-sm"
            >
              <span className="font-medium text-foreground">
                {line.product_name}{" "}
                <span className="text-muted-foreground">
                  × {line.quantity}
                </span>
              </span>
              <span className="tabular-nums text-muted-foreground">
                {formatGHS(Number(line.unit_price_ghs) * line.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex justify-between border-t border-border pt-4 text-base font-semibold">
          <span>Total</span>
          <span className="tabular-nums">
            {formatGHS(Number(order.total_ghs))}
          </span>
        </p>
      </div>

      <div className="rounded-xl border border-border bg-surface p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Activity
        </h2>
        {activity.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">No activity yet.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {activity.map((row) => (
              <li key={row.id} className="rounded-md border border-border/70 bg-background/60 p-3">
                <p className="text-xs text-muted-foreground">{formatDate(row.created_at)}</p>
                <p className="mt-0.5 text-sm font-medium text-foreground">{row.action_type}</p>
                <p className="text-xs text-muted-foreground">by {row.actor}</p>
                {row.note ? (
                  <p className="mt-1 text-sm text-muted-foreground">{row.note}</p>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
