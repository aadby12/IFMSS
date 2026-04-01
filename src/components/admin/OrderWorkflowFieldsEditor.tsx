"use client";

import { useState, useTransition } from "react";
import { updateOrderWorkflowFieldsAction } from "@/actions/shop-admin";

export function OrderWorkflowFieldsEditor({
  id,
  priority,
  assignedTo,
}: {
  id: string;
  priority: "low" | "medium" | "high";
  assignedTo: string | null;
}) {
  const [pending, startTransition] = useTransition();
  const [localPriority, setLocalPriority] = useState(priority);
  const [localAssignee, setLocalAssignee] = useState(assignedTo ?? "");
  const [error, setError] = useState<string | null>(null);

  function save(nextPriority: typeof localPriority, nextAssignee: string) {
    setError(null);
    startTransition(async () => {
      const res = await updateOrderWorkflowFieldsAction(id, nextPriority, nextAssignee);
      if (!res.ok) setError(res.error ?? "Update failed");
    });
  }

  return (
    <div className="grid gap-2 sm:max-w-xs">
      <select
        value={localPriority}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.value as typeof localPriority;
          setLocalPriority(next);
          save(next, localAssignee);
        }}
        className="rounded-md border border-border bg-surface px-2 py-1.5 text-sm"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <input
        value={localAssignee}
        disabled={pending}
        onChange={(e) => setLocalAssignee(e.target.value)}
        onBlur={() => save(localPriority, localAssignee)}
        className="rounded-md border border-border bg-surface px-2 py-1.5 text-sm"
        placeholder="Assignee"
      />
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}

