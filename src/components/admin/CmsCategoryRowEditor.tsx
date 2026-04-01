"use client";

import { useState, useTransition } from "react";
import { updateCategoryCmsFields } from "@/app/admin/cms-actions";
import type { AdminCategoryCmsRow } from "@/lib/cms/admin-data";

export function CmsCategoryRowEditor({ row }: { row: AdminCategoryCmsRow }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const [shortBlurb, setShortBlurb] = useState(row.short_blurb ?? "");
  const [heroImageUrl, setHeroImageUrl] = useState(row.hero_image_url ?? "");
  const [isActive, setIsActive] = useState(row.is_active);

  return (
    <div className="rounded-lg border border-border bg-background/70 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-foreground">{row.name}</p>
          <p className="text-xs text-muted-foreground">{row.slug}</p>
        </div>
        <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="size-4"
          />
          Active
        </label>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <input
          value={shortBlurb}
          onChange={(e) => setShortBlurb(e.target.value)}
          placeholder="Short blurb"
          className="rounded-md border border-border bg-surface px-3 py-2 sm:col-span-2"
        />
        <input
          value={heroImageUrl}
          onChange={(e) => setHeroImageUrl(e.target.value)}
          placeholder="Hero image URL (optional)"
          className="rounded-md border border-border bg-surface px-3 py-2 sm:col-span-2"
        />
      </div>
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          disabled={pending}
          onClick={() => {
            setError(null);
            setOk(false);
            startTransition(async () => {
              const res = await updateCategoryCmsFields({
                id: row.id,
                shortBlurb,
                heroImageUrl,
                isActive,
              });
              if (!res.ok) {
                setError(res.error);
                return;
              }
              setOk(true);
            });
          }}
          className="rounded-md bg-brand px-3 py-1.5 text-sm font-semibold text-brand-foreground disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save"}
        </button>
        {ok ? <span className="text-sm text-brand">Saved</span> : null}
        {error ? <span className="text-sm text-red-600">{error}</span> : null}
      </div>
    </div>
  );
}

