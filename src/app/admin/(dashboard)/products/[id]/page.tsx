import { notFound } from "next/navigation";
import {
  ProductForm,
  type ProductFormInitial,
} from "@/components/admin/ProductForm";
import {
  getAdminProductById,
  listCategoryOptionsForAdmin,
} from "@/lib/shop/admin-data";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminEditProductPage({ params }: PageProps) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    getAdminProductById(id),
    listCategoryOptionsForAdmin(),
  ]);

  if (!product) {
    notFound();
  }

  const badge = product.badge;
  const initial: ProductFormInitial = {
    id: product.id,
    category_id: product.category_id,
    slug: product.slug,
    name: product.name,
    summary: product.summary,
    description: product.description,
    price_ghs: Number(product.price_ghs),
    price_label: product.price_label,
    badge: badge === "New" || badge === "Popular" ? badge : "",
    is_active: product.is_active,
    image_url: product.image_url ?? "",
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Edit product
        </h1>
        <p className="mt-1 font-mono text-sm text-muted-foreground">
          {product.slug}
        </p>
      </div>
      <ProductForm initial={initial} categories={categories} />
    </div>
  );
}
