"use client";

import { useState, type ReactNode } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "@/components/cart/cart-context";
import { buttonLinkVariants } from "@/components/ui/button-link-variants";

type AddToCartButtonProps = {
  product: Product;
  quantity?: number;
  className?: string;
  label?: string;
  iconLeft?: ReactNode;
  /** When false, item is added without opening the cart drawer (e.g. listing cards). */
  openCart?: boolean;
  variant?: "primary" | "secondary";
  /** Full-width at all breakpoints (e.g. product cards in a tight grid). */
  fillWidth?: boolean;
  /** Exposed when `label` is short or icon-only (e.g. card uses "Cart"). */
  "aria-label"?: string;
};

export function AddToCartButton({
  product,
  quantity = 1,
  className = "",
  label = "Add to cart",
  iconLeft,
  openCart = true,
  variant = "primary",
  fillWidth = false,
  "aria-label": ariaLabel,
}: AddToCartButtonProps) {
  const { addItem, isSyncing } = useCart();
  const [error, setError] = useState<string | null>(null);

  const style = buttonLinkVariants[variant];
  const wrapCls = fillWidth ? "w-full" : "w-full sm:w-auto sm:flex-1";
  const btnW = fillWidth ? "w-full" : "w-full sm:w-auto";

  return (
    <div className={wrapCls}>
      <button
        type="button"
        aria-label={ariaLabel ?? (label ? undefined : "Add to cart")}
        disabled={isSyncing}
        onClick={async (e) => {
          e.stopPropagation();
          setError(null);
          const ok = await addItem(product, quantity, { openCart });
          if (!ok) {
            setError("Could not add to cart. Check your connection or try again.");
          }
        }}
        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-3 py-3 text-center text-sm font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:active:scale-[0.98] disabled:opacity-60 sm:min-h-10 sm:py-2.5 ${btnW} ${style} ${className}`}
      >
        {iconLeft ? (
          <span className="shrink-0 [&_svg]:size-4" aria-hidden>
            {iconLeft}
          </span>
        ) : null}
        <span className="min-w-0 whitespace-nowrap">
          {isSyncing ? "Adding…" : label}
        </span>
      </button>
      {error ? (
        <p className="mt-1 text-xs text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
