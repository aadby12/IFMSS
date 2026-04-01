"use client";

import { useState } from "react";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { BuyNowButton } from "@/components/cart/BuyNowButton";
import { IconCart } from "@/components/icons/commerce";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { fieldClassName } from "@/components/contact/form-input-styles";
import { ProductWishlistButton } from "@/components/wishlist/ProductWishlistButton";
import type { Product } from "@/lib/products";

type ProductAddToCartSectionProps = {
  product: Product;
};

export function ProductAddToCartSection({
  product,
}: ProductAddToCartSectionProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="relative rounded-xl border border-border bg-background/80 p-4 shadow-inner sm:p-5">
      <ProductWishlistButton
        slug={product.slug}
        name={product.name}
        className="absolute right-3 top-3 z-10"
      />

      <p className="pr-14">
        <EyebrowLabel>Order</EyebrowLabel>
      </p>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
        <div className="w-full max-w-[8rem]">
          <label
            htmlFor="product-qty"
            className="block text-xs font-medium text-muted-foreground"
          >
            Quantity
          </label>
          <input
            id="product-qty"
            type="number"
            inputMode="numeric"
            min={1}
            max={999}
            value={quantity}
            onChange={(e) => {
              const v = Number.parseInt(e.target.value, 10);
              if (Number.isNaN(v) || v < 1) {
                setQuantity(1);
                return;
              }
              setQuantity(Math.min(999, v));
            }}
            className={`mt-1.5 ${fieldClassName()}`}
          />
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-stretch">
        <BuyNowButton
          product={product}
          quantity={quantity}
          label="Shop now"
          className="flex-1 rounded-xl shadow-sm ring-1 ring-brand/25 hover:shadow-md"
        />
        <AddToCartButton
          product={product}
          quantity={quantity}
          openCart={false}
          variant="secondary"
          iconLeft={<IconCart />}
          className="flex-1 rounded-xl shadow-sm ring-1 ring-border/50 transition-[box-shadow,ring-color] hover:shadow-md hover:ring-brand/20"
          label="Add to cart"
        />
      </div>
    </div>
  );
}
