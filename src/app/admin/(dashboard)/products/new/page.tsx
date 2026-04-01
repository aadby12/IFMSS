import { ProductForm } from "@/components/admin/ProductForm";
import { listCategoryOptionsForAdmin } from "@/lib/shop/admin-data";

export default async function AdminNewProductPage() {
  const categories = await listCategoryOptionsForAdmin();
  const first = categories[0]?.id ?? "";

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          New product
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Creates a row in Supabase. Slug must be unique and URL-safe.
        </p>
      </div>
      {categories.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No categories found. Apply migration 004 (seed includes categories).
        </p>
      ) : (
        <ProductForm
          categories={categories}
          initial={{
            category_id: first,
            slug: "",
            name: "",
            summary: "",
            description: "",
            price_ghs: 0,
            price_label: "GH₵ 0",
            badge: "",
            is_active: true,
            image_url: "",
          }}
        />
      )}
    </div>
  );
}
