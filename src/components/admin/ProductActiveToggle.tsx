"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { setProductActiveAction } from "@/actions/shop-admin";

type ProductActiveToggleProps = {
  id: string;
  isActive: boolean;
};

export function ProductActiveToggle({
  id,
  isActive: initial,
}: ProductActiveToggleProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [active, setActive] = useState(initial);
  const [error, setError] = useState<string | null>(null);

  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
      <input
        type="checkbox"
        checked={active}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.checked;
          setActive(next);
          setError(null);
          startTransition(async () => {
            const res = await setProductActiveAction(id, next);
            if (!res.ok) {
              setError(res.error ?? "Failed");
              setActive(!next);
              return;
            }
            router.refresh();
          });
        }}
        className="size-4 rounded border-border text-brand focus:ring-brand"
      />
      <span className="text-muted-foreground">Active on storefront</span>
      {error ? (
        <span className="text-xs text-red-600" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
