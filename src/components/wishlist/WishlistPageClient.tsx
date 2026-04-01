"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { fetchWishlistProductsBySlugs } from "@/actions/wishlist";
import { ProductCard } from "@/components/products/ProductCard";
import { useWishlist } from "@/components/wishlist/wishlist-context";
import type { Product } from "@/lib/products";

export function WishlistPageClient() {
  const { slugs } = useWishlist();
  const slugKey = useMemo(() => JSON.stringify([...slugs].sort()), [slugs]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let list: string[] = [];
    try {
      const parsed = JSON.parse(slugKey) as unknown;
      if (Array.isArray(parsed)) {
        list = parsed.filter((x): x is string => typeof x === "string");
      }
    } catch {
      list = [];
    }
    if (list.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    void fetchWishlistProductsBySlugs(list).then((rows) => {
      if (!cancelled) {
        setProducts(rows);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [slugKey]);

  const missing = slugs.size - products.length;

  if (slugs.size === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface/60 px-6 py-14 text-center">
        <p className="text-base font-medium text-foreground">
          Your wishlist is empty
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Tap the heart on any product to save it here on this device.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-sm hover:bg-brand-muted"
        >
          Browse the shop
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <p className="py-12 text-center text-sm text-muted-foreground">
        Loading saved items…
      </p>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface/60 px-6 py-12 text-center">
        <p className="text-sm text-muted-foreground">
          None of your saved items are available in the catalog anymore. Clear
          the hearts on old cards or{" "}
          <Link href="/shop" className="font-semibold text-brand hover:underline">
            browse current products
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {missing > 0 ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          {missing === 1
            ? "One saved item is no longer listed."
            : `${missing} saved items are no longer listed.`}{" "}
          They stay in your list until you remove the heart on a product card.
        </p>
      ) : null}
      <ul className="grid grid-cols-2 gap-3 min-[480px]:gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4 lg:gap-5 xl:gap-6">
        {products.map((product, index) => (
          <li key={product.slug}>
            <ProductCard product={product} listIndex={index} />
          </li>
        ))}
      </ul>
    </div>
  );
}
