import { FilterBar } from "@/components/admin/FilterBar";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { WorkflowFieldsEditor } from "@/components/admin/WorkflowFieldsEditor";
import { listQuoteRequests } from "@/lib/admin-data";
import { parseSearchQuery, parseStatusFilter } from "@/lib/admin-filters";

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

function truncate(s: string, n: number) {
  if (s.length <= n) return s;
  return `${s.slice(0, n)}…`;
}

export default async function AdminQuoteRequestsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const status = parseStatusFilter(sp.status);
  const q = parseSearchQuery(sp.q);
  const rows = await listQuoteRequests({ status, q });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Quote requests
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Request-a-quote submissions ({rows.length} shown).
        </p>
      </div>

      <FilterBar
        basePath="/admin/quote-requests"
        currentStatus={status}
        currentQuery={q}
      />

      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-background/80">
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Received
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Name
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Email
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Phone
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Service
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Property
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Location
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Message
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Status
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Workflow
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={10}
                    className="px-4 py-10 text-center text-muted-foreground"
                  >
                    No quote requests match your filters.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id} className="align-top hover:bg-background/50">
                    <td className="whitespace-nowrap px-3 py-3 text-muted-foreground sm:px-4">
                      {formatDate(row.created_at)}
                    </td>
                    <td className="px-3 py-3 font-medium text-foreground sm:px-4">
                      {row.name}
                    </td>
                    <td className="max-w-[9rem] truncate px-3 py-3 sm:px-4">
                      <a
                        href={`mailto:${row.email}`}
                        className="text-brand hover:underline"
                      >
                        {row.email}
                      </a>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-muted-foreground sm:px-4">
                      <a
                        href={`tel:${row.phone.replace(/\s/g, "")}`}
                        className="hover:text-brand"
                      >
                        {row.phone}
                      </a>
                    </td>
                    <td className="max-w-[8rem] truncate px-3 py-3 text-xs text-muted-foreground sm:px-4">
                      {row.service_slug}
                    </td>
                    <td className="max-w-[6rem] truncate px-3 py-3 text-muted-foreground sm:px-4">
                      {row.property_type}
                    </td>
                    <td className="max-w-[8rem] truncate px-3 py-3 text-muted-foreground sm:px-4">
                      {row.location}
                    </td>
                    <td className="max-w-xs px-3 py-3 text-muted-foreground sm:px-4">
                      {truncate(row.message, 120)}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      <StatusSelect
                        id={row.id}
                        status={row.status}
                        table="quote_requests"
                      />
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      <WorkflowFieldsEditor
                        table="quote_requests"
                        id={row.id}
                        priority={row.priority}
                        assignedTo={row.assigned_to}
                      />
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
