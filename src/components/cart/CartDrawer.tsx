"use client";

import { useEffect, useId } from "react";
import Link from "next/link";
import { useCart } from "@/components/cart/cart-context";
import { ProductMedia } from "@/components/products/ProductMedia";
import { formatGHS } from "@/lib/money";

export function CartDrawer() {
  const titleId = useId();
  const {
    items,
    isOpen,
    isSyncing,
    closeCart,
    setQuantity,
    removeItem,
    subtotalLabel,
    totalQuantity,
  } = useCart();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/25 backdrop-blur-[4px] transition-opacity motion-reduce:backdrop-blur-none"
        aria-label="Close cart"
        onClick={closeCart}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="absolute inset-y-0 right-0 flex w-full max-w-lg flex-col border-l border-border/60 bg-surface shadow-[-18px_0_64px_-16px_rgba(15,23,42,0.24)]"
      >
        <header className="relative border-b border-border/70 bg-gradient-to-br from-brand/[0.09] via-surface to-surface px-5 py-5 sm:px-6">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id={titleId}
                className="text-lg font-semibold tracking-tight text-foreground"
              >
                Your cart
              </h2>
              {totalQuantity > 0 ? (
                <p className="mt-1 text-sm text-muted-foreground">
                  {totalQuantity} {totalQuantity === 1 ? "item" : "items"} ready for checkout
                </p>
              ) : (
                <p className="mt-1 text-sm text-muted-foreground">
                  Add products from the shop
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={closeCart}
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-brand/10 hover:text-brand"
              aria-label="Close cart"
            >
              <svg
                className="size-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {items.length === 0 ? (
            <div className="space-y-4">
              <div className="rounded-3xl border border-dashed border-border/80 bg-gradient-to-br from-background via-background to-brand/[0.03] px-5 py-10 text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand/[0.08] text-brand">
                  <svg viewBox="0 0 24 24" fill="none" className="size-7" aria-hidden>
                    <path
                      d="M3.75 4.75h1.34c.5 0 .94.33 1.08.81l.44 1.44m0 0h12.55c.7 0 1.2.69.98 1.35l-1.33 3.99a1.12 1.12 0 01-1.06.77H9.05a1.12 1.12 0 01-1.07-.8L6.61 7zm2.5 10.5a1.12 1.12 0 100 2.25 1.12 1.12 0 000-2.25zm8.5 0a1.12 1.12 0 100 2.25 1.12 1.12 0 000-2.25z"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p className="mt-4 text-base font-semibold text-foreground">Your cart is empty</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Add products to start your order and continue to our modern checkout.
                </p>
                <Link
                  href="/shop"
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground shadow-md shadow-brand/20 transition hover:bg-brand-muted"
                  onClick={closeCart}
                >
                  Browse the catalog
                </Link>
              </div>
              <div className="rounded-3xl border border-border/70 bg-surface p-5 shadow-sm">
                <p className="text-sm font-semibold text-foreground">Accepted payments</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand/[0.06] px-3 py-1 text-xs font-medium text-foreground">
                    Momo
                  </span>
                  <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand/[0.06] px-3 py-1 text-xs font-medium text-foreground">
                    Card
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-3xl border border-border/70 bg-background/70 p-4 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-foreground">Ready for checkout</p>
                    <p className="text-xs text-muted-foreground">
                      Review your items, then continue to a full secure checkout page.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand/[0.06] px-2.5 py-1 text-[11px] font-semibold text-foreground">
                      Momo
                    </span>
                    <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand/[0.06] px-2.5 py-1 text-[11px] font-semibold text-foreground">
                      Card
                    </span>
                  </div>
                </div>
              </div>
              <ul className="space-y-3">
              {items.map((line) => (
                <li
                  key={line.slug}
                  className="rounded-3xl border border-border/70 bg-gradient-to-b from-surface to-background/40 p-4 shadow-sm ring-1 ring-black/[0.03]"
                >
                  <div className="flex gap-3">
                    <Link
                      href={`/shop/product/${line.slug}`}
                      className="relative size-[4.5rem] shrink-0 overflow-hidden rounded-xl border border-border/60 bg-muted ring-1 ring-black/[0.04]"
                      onClick={closeCart}
                      aria-label={`View ${line.name}`}
                    >
                      <ProductMedia
                        src={line.imageUrl}
                        alt={line.name}
                        fill
                        sizes="72px"
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between gap-2">
                        <Link
                          href={`/shop/product/${line.slug}`}
                          className="line-clamp-2 font-semibold leading-snug text-foreground underline-offset-2 hover:text-brand hover:underline"
                          onClick={closeCart}
                        >
                          {line.name}
                        </Link>
                        <button
                          type="button"
                          disabled={isSyncing}
                          onClick={() => void removeItem(line.slug)}
                          className="h-fit shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-700 disabled:opacity-50 dark:hover:bg-red-950/30 dark:hover:text-red-400"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="mt-1.5 text-sm text-muted-foreground">
                        {line.priceLabel} each
                      </p>
                      <p className="text-sm font-semibold tabular-nums text-foreground">
                        {formatGHS(line.priceGHS * line.quantity)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2 border-t border-border/40 pt-3">
                    <label
                      htmlFor={`qty-${line.slug}`}
                      className="sr-only"
                    >
                      Quantity for {line.name}
                    </label>
                    <button
                      type="button"
                      disabled={isSyncing}
                      className="flex size-9 items-center justify-center rounded-lg border border-border/80 bg-surface text-lg font-medium text-foreground transition-colors hover:border-brand/35 hover:bg-brand/5 disabled:opacity-50"
                      onClick={() =>
                        void setQuantity(line.slug, line.quantity - 1)
                      }
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <input
                      id={`qty-${line.slug}`}
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={999}
                      disabled={isSyncing}
                      value={line.quantity}
                      onChange={(e) => {
                        const v = Number.parseInt(e.target.value, 10);
                        if (Number.isNaN(v)) return;
                        void setQuantity(line.slug, v);
                      }}
                      className="w-14 rounded-lg border border-border/80 bg-surface py-2 text-center text-sm font-semibold text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:opacity-50"
                    />
                    <button
                      type="button"
                      disabled={isSyncing}
                      className="flex size-9 items-center justify-center rounded-lg border border-border/80 bg-surface text-lg font-medium text-foreground transition-colors hover:border-brand/35 hover:bg-brand/5 disabled:opacity-50"
                      onClick={() =>
                        void setQuantity(line.slug, line.quantity + 1)
                      }
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
              </ul>
            </div>
          )}
        </div>

        <footer className="border-t border-border/70 bg-gradient-to-b from-background/50 to-background/95 px-5 py-5 sm:px-6">
          {items.length > 0 ? (
            <div className="rounded-3xl border border-brand/20 bg-gradient-to-br from-brand/[0.08] via-surface to-surface p-4 shadow-[0_16px_40px_-24px_rgba(15,118,110,0.35)] ring-1 ring-brand/10">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Subtotal
                  </p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                    {subtotalLabel}
                  </p>
                </div>
                <p className="text-right text-xs leading-relaxed text-muted-foreground">
                  Taxes and delivery are confirmed after checkout.
                </p>
              </div>
              <div className="mt-4 grid gap-2.5">
                <Link
                  href="/shop/checkout"
                  className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-brand px-4 py-3 text-sm font-semibold text-brand-foreground shadow-md shadow-brand/25 transition hover:bg-brand-muted hover:shadow-lg"
                  onClick={closeCart}
                >
                  Continue to checkout
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-background"
                  onClick={closeCart}
                >
                  Keep shopping
                </Link>
              </div>
            </div>
          ) : (
            <Link
              href="/shop"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-2xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-background"
              onClick={closeCart}
            >
              Continue shopping
            </Link>
          )}
        </footer>
      </div>
    </div>
  );
}
