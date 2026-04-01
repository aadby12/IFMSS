"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { updateOrderStatusAction } from "@/actions/shop-admin";
import type { OrderStatus } from "@/lib/supabase/database.types";

type OrderStatusSelectProps = {
  id: string;
  status: OrderStatus;
};

const options: { value: OrderStatus; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "fulfilled", label: "Fulfilled" },
  { value: "cancelled", label: "Cancelled" },
];

export function OrderStatusSelect({ id, status }: OrderStatusSelectProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [local, setLocal] = useState(status);

  function handleChange(next: OrderStatus) {
    setLocal(next);
    setError(null);
    startTransition(async () => {
      const res = await updateOrderStatusAction(id, next);
      if (!res.ok) {
        setError(res.error ?? "Failed");
        setLocal(status);
        return;
      }
      router.refresh();
    });
  }

  return (
    <div className="flex flex-col items-stretch gap-1">
      <select
        aria-label="Update order status"
        disabled={pending}
        value={local}
        onChange={(e) => handleChange(e.target.value as OrderStatus)}
        className="min-w-[8.5rem] rounded-md border border-border bg-surface px-2 py-1.5 text-xs font-medium text-foreground shadow-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:opacity-50 sm:text-sm"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error ? (
        <span className="text-xs text-red-600" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}
