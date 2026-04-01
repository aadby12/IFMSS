import { CmsMediaCreateForm } from "@/components/admin/CmsMediaCreateForm";
import { getAdminMediaAssets } from "@/lib/cms/admin-data";

export default async function AdminMediaPage() {
  const rows = await getAdminMediaAssets();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Media library</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage reusable image/video URLs for CMS content blocks.
        </p>
      </div>

      <CmsMediaCreateForm />

      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-background/80">
                <th className="px-4 py-3 font-semibold text-foreground">Title</th>
                <th className="px-4 py-3 font-semibold text-foreground">URL</th>
                <th className="px-4 py-3 font-semibold text-foreground">Tags</th>
                <th className="px-4 py-3 font-semibold text-foreground">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-muted-foreground">
                    No media assets yet.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id} className="align-top hover:bg-background/50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-foreground">{row.title}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{row.alt_text}</p>
                    </td>
                    <td className="max-w-md px-4 py-3">
                      <a
                        href={row.file_url}
                        target="_blank"
                        rel="noreferrer"
                        className="break-all text-brand hover:underline"
                      >
                        {row.file_url}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {row.tags.length ? row.tags.join(", ") : "—"}
                    </td>
                    <td className="px-4 py-3">
                      {row.is_active ? (
                        <span className="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">
                          Active
                        </span>
                      ) : (
                        <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                          Inactive
                        </span>
                      )}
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

