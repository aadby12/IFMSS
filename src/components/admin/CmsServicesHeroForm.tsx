"use client";

import { useState, useTransition } from "react";
import { saveServicesHeroBlock } from "@/app/admin/cms-actions";
import type { ServicesHeroBlock } from "@/lib/cms/types";

export function CmsServicesHeroForm({ initial }: { initial: ServicesHeroBlock }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const [form, setForm] = useState(initial);
  const [publish, setPublish] = useState(true);

  return (
    <form
      className="space-y-4 rounded-xl border border-border bg-surface p-5 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        setOk(false);
        startTransition(async () => {
          const res = await saveServicesHeroBlock({ ...form, publish });
          if (!res.ok) {
            setError(res.error);
            return;
          }
          setOk(true);
        });
      }}
    >
      <h2 className="text-lg font-semibold text-foreground">Services hero</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block font-medium text-foreground">Eyebrow</span>
          <input
            value={form.eyebrow}
            onChange={(e) => setForm((p) => ({ ...p, eyebrow: e.target.value }))}
            className="w-full rounded-md border border-border bg-background px-3 py-2"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-foreground">Title</span>
          <input
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            className="w-full rounded-md border border-border bg-background px-3 py-2"
          />
        </label>
        <label className="text-sm sm:col-span-2">
          <span className="mb-1 block font-medium text-foreground">Description</span>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            className="w-full rounded-md border border-border bg-background px-3 py-2"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-foreground">Hero image URL</span>
          <input
            value={form.heroImageSrc}
            onChange={(e) => setForm((p) => ({ ...p, heroImageSrc: e.target.value }))}
            className="w-full rounded-md border border-border bg-background px-3 py-2"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-foreground">Hero image alt</span>
          <input
            value={form.heroImageAlt}
            onChange={(e) => setForm((p) => ({ ...p, heroImageAlt: e.target.value }))}
            className="w-full rounded-md border border-border bg-background px-3 py-2"
          />
        </label>
      </div>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      {ok ? <p className="text-sm text-brand">Saved and published.</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground disabled:opacity-60"
      >
        {pending ? "Saving…" : publish ? "Save & publish services hero" : "Save as draft"}
      </button>
      <label className="ml-3 inline-flex items-center gap-2 text-sm text-muted-foreground">
        <input
          type="checkbox"
          checked={publish}
          onChange={(e) => setPublish(e.target.checked)}
          className="size-4"
        />
        Publish immediately
      </label>
    </form>
  );
}

