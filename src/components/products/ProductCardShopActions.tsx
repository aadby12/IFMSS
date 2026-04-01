"use client";

import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { BuyNowButton } from "@/components/cart/BuyNowButton";
import { IconCart } from "@/components/icons/commerce";
import type { Product } from "@/lib/products";

type ProductCardShopActionsProps = {
  product: Product;
};

export function ProductCardShopActions({ product }: ProductCardShopActionsProps) {
  const btnBase =
    "min-h-11 gap-2.5 overflow-visible px-4 py-3 text-sm font-semibold md:min-h-12 md:text-[0.95rem]";

  return (
    <div className="flex flex-col items-stretch gap-2.5">
      <div className="flex min-w-0">
        <BuyNowButton
          product={product}
          fillWidth
          label="Buy now"
          className={`rounded-2xl shadow-md shadow-brand/25 ring-1 ring-brand/25 transition-[transform,box-shadow] duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:shadow-lg motion-safe:hover:shadow-brand/30 motion-safe:active:translate-y-0 [&_span]:tracking-tight ${btnBase}`}
        />
      </div>
      <div className="flex min-w-0">
        <AddToCartButton
          product={product}
          openCart
          variant="secondary"
          fillWidth
          iconLeft={<IconCart />}
          label="Add to cart"
          className={`rounded-2xl border-border/80 bg-background/80 shadow-none ring-1 ring-border/60 transition-[box-shadow,transform,border-color,background-color] duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:border-brand/25 motion-safe:hover:bg-surface motion-safe:hover:shadow-sm motion-safe:hover:ring-brand/10 [&_span]:tracking-tight ${btnBase}`}
        />
      </div>
    </div>
  );
}
