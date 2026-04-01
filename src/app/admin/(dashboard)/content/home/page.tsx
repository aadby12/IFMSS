import { CmsHomeHeroForm } from "@/components/admin/CmsHomeHeroForm";
import { getAdminHomeHeroBlock } from "@/lib/cms/admin-data";

export default async function AdminContentHomePage() {
  const hero = await getAdminHomeHeroBlock();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Home content</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Edit and publish homepage hero content.
        </p>
      </div>
      <CmsHomeHeroForm initial={hero} />
    </div>
  );
}

