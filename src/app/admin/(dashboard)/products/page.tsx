import Link from "next/link";
import { ProductActiveToggle } from "@/components/admin/ProductActiveToggle";
import { listAdminProducts } from "@/lib/shop/admin-data";
import { formatGHS } from "@/lib/money";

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

export default async function AdminProductsPage() {
  const rows = await listAdminProducts();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Products
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage catalog items stored in Supabase ({rows.length} SKUs).
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex min-h-10 items-center justify-center rounded-md bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground shadow-sm hover:bg-brand-muted"
        >
          Add product
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-background/80">
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Updated
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Name
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Category
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Price
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Storefront
                </th>
                <th className="px-3 py-3 font-semibold text-foreground sm:px-4">
                  Edit
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-muted-foreground"
                  >
                    No products yet. Run migrations and seed, or add one.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id} className="align-top hover:bg-background/50">
                    <td className="whitespace-nowrap px-3 py-3 text-muted-foreground sm:px-4">
                      {formatDate(row.updated_at)}
                    </td>
                    <td className="px-3 py-3 font-medium text-foreground sm:px-4">
                      <span className="block">{row.name}</span>
                      <span className="mt-0.5 block font-mono text-xs text-muted-foreground">
                        {row.slug}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-muted-foreground sm:px-4">
                      {row.category_name}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      {row.price_label}
                      <span className="ml-2 text-xs text-muted-foreground">
                        ({formatGHS(Number(row.price_ghs))})
                      </span>
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      <ProductActiveToggle id={row.id} isActive={row.is_active} />
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      <Link
                        href={`/admin/products/${row.id}`}
                        className="font-semibold text-brand hover:underline"
                      >
                        Edit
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
