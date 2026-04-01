import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { ShopCatalog } from "@/components/shop/ShopCatalog";
import {
  fetchAllCategorySlugs,
  fetchShopCategories,
  fetchShopProducts,
} from "@/lib/shop/queries-public";
import {
  findCategoryBySlug,
  getProductsByCategorySlug,
} from "@/lib/products";
import { categoryProductCounts } from "@/lib/shop/category-counts";
import { ds } from "@/lib/design-system";
import { companyShortName } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await fetchAllCategorySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const categories = await fetchShopCategories();
  const category = findCategoryBySlug(categories, slug);
  if (!category) {
    return { title: "Category" };
  }
  return {
    title: category.name,
    description: `${category.name} — ${companyShortName} shop.`,
  };
}

export default async function ShopCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const [categories, allProducts] = await Promise.all([
    fetchShopCategories(),
    fetchShopProducts(),
  ]);
  const category = findCategoryBySlug(categories, slug);
  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategorySlug(allProducts, slug);
  const { bySlug, storeTotal } = categoryProductCounts(allProducts, categories);

  return (
    <div className="flex flex-1 flex-col">
      <section
        className={ds.shopSectionY}
        aria-label={`${category.name} products`}
      >
        <Container>
          <ShopCatalog
            products={categoryProducts}
            categories={categories}
            categoryCounts={bySlug}
            storeTotal={storeTotal}
            mode="category"
            activeCategory={category}
          />
        </Container>
      </section>
    </div>
  );
}
