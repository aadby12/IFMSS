import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { marketingImages } from "@/lib/marketing-images";
import { fetchFeaturedShopProducts } from "@/lib/shop/queries-public";

export async function FeaturedProducts() {
  const items = await fetchFeaturedShopProducts(4);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="border-t border-border bg-background py-section"
    >
      <Container>
        <SectionHeader
          id="products-heading"
          eyebrow="Supplies & equipment"
          title="Featured products"
          description="Consumables and tools we supply with our programmes — or on their own when your sites need a dependable restock."
          className="animate-fade-in"
        />
        <div className="animate-fade-in animation-delay-100 relative mt-8 aspect-[5/1] max-h-48 min-h-[5.5rem] w-full overflow-hidden rounded-2xl border border-border/80 bg-muted shadow-md ring-1 ring-black/[0.04] sm:mt-10">
          <Image
            src={marketingImages.shopGrid.src}
            alt={marketingImages.shopGrid.alt}
            fill
            sizes="(max-width: 1280px) 100vw, 72rem"
            className="object-cover object-center"
          />
        </div>
        {items.length === 0 ? (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            No products in the catalog yet. Add items in the admin dashboard.
          </p>
        ) : (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {items.map((product, i) => (
              <li
                key={product.slug}
                className={`animate-fade-in ${
                  ["", "animation-delay-100", "animation-delay-200", "animation-delay-300"][i % 4]
                }`}
              >
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        )}
        <p className="animate-fade-in animation-delay-400 mt-10 text-center text-sm text-muted-foreground">
          <Link
            href="/shop"
            className="font-semibold text-brand underline-offset-2 hover:underline"
          >
            Browse the shop
          </Link>{" "}
          for the full catalog.
        </p>
      </Container>
    </section>
  );
}
