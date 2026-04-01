"use client";

import { useState, useTransition } from "react";
import {
  updateInquiryWorkflowFields,
  updateQuoteWorkflowFields,
} from "@/app/admin/actions";

type Props = {
  table: "inquiries" | "quote_requests";
  id: string;
  priority: "low" | "medium" | "high";
  assignedTo: string | null;
};

export function WorkflowFieldsEditor({ table, id, priority, assignedTo }: Props) {
  const [pending, startTransition] = useTransition();
  const [localPriority, setLocalPriority] = useState(priority);
  const [localAssignee, setLocalAssignee] = useState(assignedTo ?? "");
  const [error, setError] = useState<string | null>(null);

  function save(nextPriority: typeof localPriority, nextAssignee: string) {
    setError(null);
    startTransition(async () => {
      const fn =
        table === "inquiries"
          ? updateInquiryWorkflowFields
          : updateQuoteWorkflowFields;
      const res = await fn(id, nextPriority, nextAssignee);
      if (!res.ok) setError(res.error ?? "Update failed");
    });
  }

  return (
    <div className="space-y-1.5">
      <select
        aria-label="Update priority"
        disabled={pending}
        value={localPriority}
        onChange={(e) => {
          const next = e.target.value as typeof localPriority;
          setLocalPriority(next);
          save(next, localAssignee);
        }}
        className="min-w-[7rem] rounded-md border border-border bg-surface px-2 py-1.5 text-xs font-medium text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:opacity-50"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <input
        value={localAssignee}
        disabled={pending}
        onBlur={() => save(localPriority, localAssignee)}
        onChange={(e) => setLocalAssignee(e.target.value)}
        placeholder="Assignee"
        className="w-full min-w-[8.5rem] rounded-md border border-border bg-surface px-2 py-1.5 text-xs text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:opacity-50"
      />
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}

