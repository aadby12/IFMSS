"use client";

import { useState } from "react";
import {
  placeOrderAction,
  startPaystackCheckoutAction,
} from "@/actions/checkout";
import { fieldClassName } from "@/components/contact/form-input-styles";
import { useCart } from "@/components/cart/cart-context";

type CartCheckoutFormProps = {
  /** Drawer layout: no top rule / extra margin above the form. */
  compact?: boolean;
  /** Hide local heading when parent already labels this section. */
  hideHeading?: boolean;
};

export function CartCheckoutForm({
  compact = false,
  hideHeading = false,
}: CartCheckoutFormProps) {
  const { items, refreshCart } = useCart();
  const [paymentMode, setPaymentMode] = useState<"online" | "later">("online");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [pending, setPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [payPending, setPayPending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmedId, setConfirmedId] = useState<string | null>(null);
  const payLabel = payPending ? "Redirecting to payment..." : "Pay with Momo or Card";

  if (items.length === 0 && !confirmedId) return null;

  if (confirmedId) {
    return (
      <div
        className={
          compact
            ? "space-y-3"
            : "mt-6 space-y-3 border-t border-border pt-6"
        }
      >
        <h3 className="text-sm font-semibold text-brand">Order received</h3>
        <p className="text-sm text-muted-foreground">
          Reference ID: <span className="font-mono text-foreground">{confirmedId}</span>.
          We will contact you to confirm payment and delivery.
        </p>
        <button
          type="button"
          className="text-sm font-semibold text-brand underline-offset-2 hover:underline"
          onClick={() => setConfirmedId(null)}
        >
          Dismiss
        </button>
      </div>
    );
  }

  return (
    <form
      className={
        compact
          ? "space-y-4"
          : "mt-6 space-y-4 border-t border-border pt-6"
      }
      onSubmit={async (e) => {
        e.preventDefault();
        setErrorMessage(null);
        setFieldErrors({});
        if (paymentMode === "online") {
          setPayPending(true);
          try {
            await refreshCart();
            const res = await startPaystackCheckoutAction({
              customerName: name,
              customerEmail: email,
              customerPhone: phone || undefined,
              notes: notes || undefined,
            });
            if (!res.ok) {
              setErrorMessage(res.error);
              if (res.fieldErrors) setFieldErrors(res.fieldErrors);
              if (res.error.toLowerCase().includes("cart")) {
                await refreshCart();
              }
              return;
            }
            await refreshCart();
            window.location.href = res.checkoutUrl;
          } finally {
            setPayPending(false);
          }
          return;
        }

        setPending(true);
        try {
          await refreshCart();
          const res = await placeOrderAction({
            customerName: name,
            customerEmail: email,
            customerPhone: phone || undefined,
            notes: notes || undefined,
          });
          if (res.ok) {
            setConfirmedId(res.orderId);
            setName("");
            setEmail("");
            setPhone("");
            setNotes("");
            await refreshCart();
          } else {
            setErrorMessage(res.error);
            if (res.fieldErrors) setFieldErrors(res.fieldErrors);
            if (res.error.toLowerCase().includes("cart")) {
              await refreshCart();
            }
          }
        } finally {
          setPending(false);
        }
      }}
    >
      {!hideHeading ? (
        <>
          <h3 className="text-sm font-semibold text-foreground">Checkout</h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Pay online using Momo or Card, or place as a pending order for IFMSS
            to confirm manually.
          </p>
        </>
      ) : null}
      <div className="rounded-xl border border-border/70 bg-background/60 p-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Payment methods
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand/[0.06] px-2.5 py-1 text-xs font-medium text-foreground">
            Momo
          </span>
          <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand/[0.06] px-2.5 py-1 text-xs font-medium text-foreground">
            Card
          </span>
        </div>
      </div>
      <div>
        <label
          htmlFor="co-name"
          className="block text-xs font-medium text-muted-foreground"
        >
          Full name
        </label>
        <input
          id="co-name"
          name="customerName"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={`mt-1.5 ${fieldClassName(!!fieldErrors.customerName)}`}
          autoComplete="name"
        />
        {fieldErrors.customerName ? (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.customerName}</p>
        ) : null}
      </div>
      <div>
        <label
          htmlFor="co-email"
          className="block text-xs font-medium text-muted-foreground"
        >
          Email
        </label>
        <input
          id="co-email"
          name="customerEmail"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`mt-1.5 ${fieldClassName(!!fieldErrors.customerEmail)}`}
          autoComplete="email"
        />
        {fieldErrors.customerEmail ? (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.customerEmail}</p>
        ) : null}
      </div>
      <div>
        <label
          htmlFor="co-phone"
          className="block text-xs font-medium text-muted-foreground"
        >
          Phone (optional)
        </label>
        <input
          id="co-phone"
          name="customerPhone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={`mt-1.5 ${fieldClassName(!!fieldErrors.customerPhone)}`}
          autoComplete="tel"
        />
      </div>
      <div>
        <label
          htmlFor="co-notes"
          className="block text-xs font-medium text-muted-foreground"
        >
          Notes (optional)
        </label>
        <textarea
          id="co-notes"
          name="notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={`mt-1.5 ${fieldClassName(!!fieldErrors.notes)}`}
        />
      </div>
      {errorMessage ? (
        <p className="text-sm text-red-600" role="alert">
          {errorMessage}
        </p>
      ) : null}
      <div className="space-y-2.5">
        <button
          type="submit"
          disabled={payPending || pending}
          onClick={() => setPaymentMode("online")}
          className="flex w-full min-h-11 items-center justify-center rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-brand-foreground shadow-md shadow-brand/25 transition-[transform,box-shadow] hover:bg-brand-muted hover:shadow-lg disabled:opacity-60 motion-safe:active:scale-[0.99]"
        >
          {payLabel}
        </button>
        <button
          type="submit"
          disabled={pending || payPending}
          onClick={() => setPaymentMode("later")}
          className="flex w-full min-h-11 items-center justify-center rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-background disabled:opacity-60"
        >
          {pending ? "Submitting…" : "Place order (pay later)"}
        </button>
      </div>
    </form>
  );
}
