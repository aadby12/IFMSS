import { CmsCategoryRowEditor } from "@/components/admin/CmsCategoryRowEditor";
import { listAdminCategoryCmsRows } from "@/lib/cms/admin-data";

export default async function AdminCategoriesPage() {
  const rows = await listAdminCategoryCmsRows();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Categories</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage category visibility and CMS presentation fields.
        </p>
      </div>
      <div className="space-y-3">
        {rows.map((row) => (
          <CmsCategoryRowEditor key={row.id} row={row} />
        ))}
      </div>
    </div>
  );
}

