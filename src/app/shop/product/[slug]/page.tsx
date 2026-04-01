import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { ProductMedia } from "@/components/products/ProductMedia";
import { ProductAddToCartSection } from "@/components/shop/ProductAddToCartSection";
import { ShopBrowseLayout } from "@/components/shop/ShopBrowseLayout";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import {
  fetchAllProductSlugs,
  fetchShopCategories,
  fetchShopProductBySlug,
  fetchShopProducts,
} from "@/lib/shop/queries-public";
import { categoryProductCounts } from "@/lib/shop/category-counts";
import { findCategoryBySlug } from "@/lib/products";
import { ds } from "@/lib/design-system";
import { companyShortName } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await fetchAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchShopProductBySlug(slug);
  if (!product) {
    return { title: "Product" };
  }
  return {
    title: product.name,
    description: `${product.summary} — ${companyShortName}.`,
  };
}

export default async function ShopProductPage({ params }: PageProps) {
  const { slug } = await params;
  const [product, categories, allProducts] = await Promise.all([
    fetchShopProductBySlug(slug),
    fetchShopCategories(),
    fetchShopProducts(),
  ]);
  if (!product) {
    notFound();
  }

  const category = findCategoryBySlug(categories, product.categorySlug);
  const categoryName = category?.name ?? "Shop";
  const { bySlug, storeTotal } = categoryProductCounts(allProducts, categories);

  return (
    <div className="flex flex-1 flex-col">
      <section className={ds.shopSectionY} aria-label="Product details">
        <Container>
          <ShopBrowseLayout
            categories={categories}
            categoryCounts={bySlug}
            storeTotal={storeTotal}
            activeCategorySlug={product.categorySlug}
          >
            <div className="space-y-6 sm:space-y-8">
              <p className="text-sm text-muted-foreground">
                <Link
                  href="/shop"
                  className="font-semibold text-brand underline-offset-2 hover:underline"
                >
                  All products
                </Link>
                {category ? (
                  <>
                    <span aria-hidden className="mx-2 text-border">
                      /
                    </span>
                    <Link
                      href={`/shop/category/${category.slug}`}
                      className="font-semibold text-brand underline-offset-2 hover:underline"
                    >
                      {category.name}
                    </Link>
                  </>
                ) : null}
                <span aria-hidden className="mx-2 text-border">
                  /
                </span>
                <span className="text-foreground">{product.name}</span>
              </p>

              <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
                <div>
                  <div className="relative aspect-[4/3] w-full max-w-lg overflow-hidden rounded-3xl border border-border/90 bg-muted shadow-[0_20px_50px_-24px_rgba(15,118,110,0.25)] ring-1 ring-black/[0.06]">
                    <ProductMedia
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 32rem"
                      imgClassName="motion-safe:transition motion-safe:duration-500"
                    />
                  </div>
                  {product.badge ? (
                    <p className="mt-4">
                      <span className="inline-flex rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                        {product.badge}
                      </span>
                    </p>
                  ) : null}
                </div>
                <div>
                  <p>
                    <EyebrowLabel>{categoryName}</EyebrowLabel>
                  </p>
                  <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    {product.name}
                  </h1>
                  <p className="mt-4 text-2xl font-semibold text-foreground">
                    {product.priceLabel}
                  </p>
                  <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>
                  <div className="mt-8 border-t border-border pt-8">
                    <ProductAddToCartSection product={product} />
                  </div>
                </div>
              </div>
            </div>
          </ShopBrowseLayout>
        </Container>
      </section>
    </div>
  );
}
