import Link from "next/link";
import { OrderStatusBadge } from "@/components/admin/OrderStatusBadge";
import { StatusBadge } from "@/components/admin/StatusBadge";
import {
  getPageVisitCount,
  getUniqueVisitorCount,
  getTopRequestedServices,
  getTotalInquiriesCount,
} from "@/lib/admin-analytics-stats";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { InquiryStatus, OrderStatus } from "@/lib/supabase/database.types";
import { countOrdersByStatus } from "@/lib/shop/admin-data";

async function countByStatus(
  table: "inquiries" | "quote_requests",
  status: InquiryStatus,
) {
  const supabase = await createSupabaseServerClient();
  const { count, error } = await supabase
    .from(table)
    .select("*", { count: "exact", head: true })
    .eq("status", status);
  if (error) return 0;
  return count ?? 0;
}

export default async function AdminOverviewPage() {
  const [
    inqNew,
    inqContacted,
    inqClosed,
    quoteNew,
    quoteContacted,
    quoteClosed,
    pageVisits,
    uniqueVisitors,
    totalInquiries,
    topServices,
    ordPending,
    ordConfirmed,
    ordFulfilled,
    ordCancelled,
  ] = await Promise.all([
    countByStatus("inquiries", "new"),
    countByStatus("inquiries", "contacted"),
    countByStatus("inquiries", "closed"),
    countByStatus("quote_requests", "new"),
    countByStatus("quote_requests", "contacted"),
    countByStatus("quote_requests", "closed"),
    getPageVisitCount(),
    getUniqueVisitorCount(),
    getTotalInquiriesCount(),
    getTopRequestedServices(8),
    countOrdersByStatus("pending"),
    countOrdersByStatus("confirmed"),
    countOrdersByStatus("fulfilled"),
    countOrdersByStatus("cancelled"),
  ]);

  const orderRows: { label: string; count: number; status: OrderStatus }[] = [
    { label: "Pending", count: ordPending, status: "pending" },
    { label: "Confirmed", count: ordConfirmed, status: "confirmed" },
    { label: "Fulfilled", count: ordFulfilled, status: "fulfilled" },
    { label: "Cancelled", count: ordCancelled, status: "cancelled" },
  ];

  const cards = [
    {
      title: "Inquiries",
      href: "/admin/inquiries",
      total: inqNew + inqContacted + inqClosed,
      rows: [
        { label: "New", count: inqNew, status: "new" as const },
        {
          label: "Contacted",
          count: inqContacted,
          status: "contacted" as const,
        },
        { label: "Closed", count: inqClosed, status: "closed" as const },
      ],
    },
    {
      title: "Quote requests",
      href: "/admin/quote-requests",
      total: quoteNew + quoteContacted + quoteClosed,
      rows: [
        { label: "New", count: quoteNew, status: "new" as const },
        {
          label: "Contacted",
          count: quoteContacted,
          status: "contacted" as const,
        },
        { label: "Closed", count: quoteClosed, status: "closed" as const },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Overview
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Quick snapshot of contact enquiries, quotes, and site activity.
        </p>
      </div>

      <section
        aria-labelledby="analytics-heading"
        className="rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-6"
      >
        <h2
          id="analytics-heading"
          className="text-lg font-semibold text-foreground"
        >
          Analytics &amp; insights
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Unique visitors are based on a persistent browser token. Page visits
          and clicks are logged from the public site (including add-to-cart and
          orders when enabled). Inquiries count is from your database. Top
          services are derived from quote request forms.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-background/60 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Unique visitors
            </p>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-brand">
              {uniqueVisitors}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Distinct devices/browsers (public pages)
            </p>
          </div>
          <div className="rounded-lg border border-border bg-background/60 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Total inquiries
            </p>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-brand">
              {totalInquiries}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              All contact form records
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Page views logged:{" "}
              <span className="tabular-nums font-semibold text-foreground">
                {pageVisits}
              </span>
            </p>
            <Link
              href="/admin/inquiries"
              className="mt-2 inline-block text-sm font-semibold text-brand hover:underline"
            >
              Open inquiries →
            </Link>
          </div>
        </div>
        <div className="mt-6 rounded-lg border border-border bg-background/60 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Most requested services
          </p>
          {topServices.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">
              No quote data yet.
            </p>
          ) : (
            <ol className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {topServices.map((row, i) => (
                <li
                  key={row.slug}
                  className="flex items-center justify-between gap-2 rounded-md border border-border/80 bg-surface px-3 py-2"
                >
                  <span className="min-w-0 truncate text-foreground">
                    <span className="text-muted-foreground">{i + 1}.</span>{" "}
                    {row.label}
                  </span>
                  <span className="shrink-0 tabular-nums font-semibold text-brand">
                    {row.count}
                  </span>
                </li>
              ))}
            </ol>
          )}
          <Link
            href="/admin/quote-requests"
            className="mt-3 inline-block text-sm font-semibold text-brand hover:underline"
          >
            Open quote requests →
          </Link>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.title}
            className="rounded-xl border border-border bg-surface p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  {c.title}
                </h2>
                <p className="mt-1 text-3xl font-semibold tabular-nums text-brand">
                  {c.total}
                </p>
                <p className="text-xs text-muted-foreground">Total records</p>
              </div>
              <Link
                href={c.href}
                className="shrink-0 text-sm font-semibold text-brand hover:underline"
              >
                View all →
              </Link>
            </div>
            <ul className="mt-4 space-y-2 border-t border-border pt-4">
              {c.rows.map((r) => (
                <li
                  key={r.label}
                  className="flex items-center justify-between gap-2 text-sm"
                >
                  <span className="flex items-center gap-2">
                    <StatusBadge status={r.status} />
                    <Link
                      href={`${c.href}?status=${r.status}`}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      {r.label}
                    </Link>
                  </span>
                  <span className="tabular-nums font-medium text-foreground">
                    {r.count}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="rounded-xl border border-border bg-surface p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Orders</h2>
              <p className="mt-1 text-3xl font-semibold tabular-nums text-brand">
                {ordPending + ordConfirmed + ordFulfilled + ordCancelled}
              </p>
              <p className="text-xs text-muted-foreground">Shop checkout</p>
            </div>
            <Link
              href="/admin/orders"
              className="shrink-0 text-sm font-semibold text-brand hover:underline"
            >
              View all →
            </Link>
          </div>
          <ul className="mt-4 space-y-2 border-t border-border pt-4">
            {orderRows.map((r) => (
              <li
                key={r.label}
                className="flex items-center justify-between gap-2 text-sm"
              >
                <span className="flex items-center gap-2">
                  <OrderStatusBadge status={r.status} />
                  <Link
                    href="/admin/orders"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {r.label}
                  </Link>
                </span>
                <span className="tabular-nums font-medium text-foreground">
                  {r.count}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
