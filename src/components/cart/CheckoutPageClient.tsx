"use client";

import Link from "next/link";
import { CartCheckoutForm } from "@/components/cart/CartCheckoutForm";
import { useCart } from "@/components/cart/cart-context";
import { ProductMedia } from "@/components/products/ProductMedia";
import { formatGHS } from "@/lib/money";

export function CheckoutPageClient() {
  const { items, subtotalLabel, totalQuantity, openCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-[2rem] border border-border/70 bg-surface p-8 text-center shadow-sm">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-brand/[0.08] text-brand">
          <svg viewBox="0 0 24 24" fill="none" className="size-8" aria-hidden>
            <path
              d="M3.75 4.75h1.34c.5 0 .94.33 1.08.81l.44 1.44m0 0h12.55c.7 0 1.2.69.98 1.35l-1.33 3.99a1.12 1.12 0 01-1.06.77H9.05a1.12 1.12 0 01-1.07-.8L6.61 7zm2.5 10.5a1.12 1.12 0 100 2.25 1.12 1.12 0 000-2.25zm8.5 0a1.12 1.12 0 100 2.25 1.12 1.12 0 000-2.25z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
          Your checkout is empty
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Add products to your cart, then come back here to complete payment.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/shop"
            className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground shadow-md shadow-brand/20 transition hover:bg-brand-muted"
          >
            Browse products
          </Link>
          <button
            type="button"
            onClick={openCart}
            className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-background"
          >
            Open cart
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_24rem] lg:items-start">
      <section className="space-y-6">
        <div className="rounded-[2rem] border border-border/70 bg-gradient-to-br from-brand/[0.08] via-surface to-surface p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">
            Secure checkout
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Fast, modern payment flow.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Complete your order with a clean checkout experience. Pay instantly with
            Momo or Card, or place the order and confirm payment later.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center rounded-full border border-brand/20 bg-surface/90 px-3 py-1.5 text-sm font-medium text-foreground">
              Momo
            </span>
            <span className="inline-flex items-center rounded-full border border-brand/20 bg-surface/90 px-3 py-1.5 text-sm font-medium text-foreground">
              Card
            </span>
          </div>
        </div>

        <div className="rounded-[2rem] border border-border/70 bg-surface p-6 shadow-sm sm:p-8">
          <CartCheckoutForm />
        </div>
      </section>

      <aside className="lg:sticky lg:top-24">
        <div className="overflow-hidden rounded-[2rem] border border-border/70 bg-surface shadow-sm">
          <div className="border-b border-border/60 bg-background/60 px-5 py-5 sm:px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Order summary
            </p>
            <div className="mt-3 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">
                  {totalQuantity} {totalQuantity === 1 ? "item" : "items"}
                </p>
                <p className="text-2xl font-semibold tracking-tight text-foreground">
                  {subtotalLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={openCart}
                className="inline-flex min-h-10 items-center justify-center rounded-xl border border-border bg-surface px-3 py-2 text-sm font-semibold text-foreground transition hover:bg-background"
              >
                Edit cart
              </button>
            </div>
          </div>

          <ul className="space-y-3 px-5 py-5 sm:px-6">
            {items.map((line) => (
              <li
                key={line.slug}
                className="flex gap-3 rounded-2xl border border-border/60 bg-background/55 p-3"
              >
                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-border/60 bg-muted">
                  <ProductMedia
                    src={line.imageUrl}
                    alt={line.name}
                    fill
                    sizes="80px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm font-semibold text-foreground">
                    {line.name}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {line.priceLabel} each
                  </p>
                  <div className="mt-2 flex items-end justify-between gap-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      Qty {line.quantity}
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {formatGHS(line.priceGHS * line.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-border/60 px-5 py-5 sm:px-6">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold text-foreground">{subtotalLabel}</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Payment is handled securely. Delivery and any final confirmation details
              are reviewed after checkout.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
