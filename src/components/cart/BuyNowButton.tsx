"use client";

import { useState, type ReactNode } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "@/components/cart/cart-context";

type BuyNowButtonProps = {
  product: Product;
  quantity?: number;
  className?: string;
  iconLeft?: ReactNode;
  fillWidth?: boolean;
  /** Default "Buy now"; use e.g. "Buy" in tight card layouts. */
  label?: string;
};

export function BuyNowButton({
  product,
  quantity = 1,
  className = "",
  iconLeft,
  fillWidth = false,
  label = "Buy now",
}: BuyNowButtonProps) {
  const { addItem, isSyncing } = useCart();
  const [error, setError] = useState<string | null>(null);

  const wrapCls = fillWidth ? "w-full" : "w-full sm:w-auto sm:flex-1";
  const btnW = fillWidth ? "w-full" : "w-full sm:w-auto";

  return (
    <div className={wrapCls}>
      <button
        type="button"
        disabled={isSyncing}
        onClick={async (e) => {
          e.stopPropagation();
          setError(null);
          const ok = await addItem(product, quantity, { openCart: true });
          if (!ok) {
            setError("Could not add item. Try again.");
          }
        }}
        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-brand px-3 py-3 text-center text-sm font-semibold text-brand-foreground shadow-md shadow-brand/25 transition-all duration-200 hover:bg-brand-muted hover:shadow-lg hover:shadow-brand/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:active:scale-[0.98] disabled:opacity-60 sm:min-h-10 sm:py-2.5 ${btnW} ${className}`}
      >
        {iconLeft ? (
          <span className="shrink-0 [&_svg]:size-4" aria-hidden>
            {iconLeft}
          </span>
        ) : null}
        <span className="whitespace-nowrap px-0.5 text-center">
          {isSyncing ? "Working…" : label}
        </span>
      </button>
      {error ? (
        <p className="mt-1 text-center text-xs text-red-600 sm:text-left" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
