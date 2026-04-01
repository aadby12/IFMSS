import { CmsServicesHeroForm } from "@/components/admin/CmsServicesHeroForm";
import { getAdminServicesHeroBlock } from "@/lib/cms/admin-data";

export default async function AdminContentServicesPage() {
  const hero = await getAdminServicesHeroBlock();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Services content
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Edit and publish services page hero content.
        </p>
      </div>
      <CmsServicesHeroForm initial={hero} />
    </div>
  );
}

