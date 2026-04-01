"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  updateInquiryStatus,
  updateQuoteRequestStatus,
} from "@/app/admin/actions";
import type { InquiryStatus } from "@/lib/supabase/database.types";

type StatusSelectProps = {
  id: string;
  status: InquiryStatus;
  table: "inquiries" | "quote_requests";
};

const options: { value: InquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "closed", label: "Closed" },
];

export function StatusSelect({ id, status, table }: StatusSelectProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [local, setLocal] = useState(status);

  function handleChange(next: InquiryStatus) {
    setLocal(next);
    setError(null);
    startTransition(async () => {
      const fn =
        table === "inquiries" ? updateInquiryStatus : updateQuoteRequestStatus;
      const res = await fn(id, next);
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
        aria-label="Update status"
        disabled={pending}
        value={local}
        onChange={(e) => handleChange(e.target.value as InquiryStatus)}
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
