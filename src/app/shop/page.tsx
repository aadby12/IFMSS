import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";

import { ShopCatalog } from "@/components/shop/ShopCatalog";

import { ShopPageHero } from "@/components/shop/ShopPageHero";

import {
  fetchShopCategories,
  fetchShopProducts,
} from "@/lib/shop/queries-public";
import { categoryProductCounts } from "@/lib/shop/category-counts";

import { ds } from "@/lib/design-system";

import { companyShortName } from "@/lib/site";



export const metadata: Metadata = {

  title: "Shop — Products",

  description: `${companyShortName} — browse supplies and equipment.`,

};



export default async function ShopProductsPage() {

  const [products, categories] = await Promise.all([
    fetchShopProducts(),
    fetchShopCategories(),
  ]);

  const { bySlug, storeTotal } = categoryProductCounts(products, categories);



  return (

    <div className="flex flex-1 flex-col">

      <section
        className="border-b border-border bg-background py-6 sm:py-8 lg:py-10"

      >

        <Container>

          <ShopPageHero
            eyebrow="Shop"
            title="Shop site supplies and equipment"
            description="Browse practical products by category, compare what fits your site, and move to checkout in a few steps. The flow stays simple, with cart review and payment before confirmation."
            totalProducts={storeTotal}
            totalCategories={categories.length}
          />

        </Container>

      </section>

      <section
        id="shop-catalog"
        className="bg-gradient-to-b from-background via-background to-brand/[0.025] py-6 sm:py-8 lg:py-10"
        aria-label="Product catalog"
      >

        <Container>

          <ShopCatalog
            products={products}
            categories={categories}
            categoryCounts={bySlug}
            storeTotal={storeTotal}
            mode="store"
          />

        </Container>

      </section>

    </div>

  );

}

