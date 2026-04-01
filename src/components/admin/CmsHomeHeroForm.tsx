"use client";

import { useState, useTransition } from "react";
import { saveHomeHeroBlock } from "@/app/admin/cms-actions";
import type { HeroBlock } from "@/lib/cms/types";

export function CmsHomeHeroForm({ initial }: { initial: HeroBlock }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const [form, setForm] = useState(initial);
  const [publish, setPublish] = useState(true);

  function set<K extends keyof HeroBlock>(key: K, value: HeroBlock[K]) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  return (
    <form
      className="space-y-4 rounded-xl border border-border bg-surface p-5 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        setOk(false);
        startTransition(async () => {
          const res = await saveHomeHeroBlock({ ...form, publish });
          if (!res.ok) {
            setError(res.error);
            return;
          }
          setOk(true);
        });
      }}
    >
      <h2 className="text-lg font-semibold text-foreground">Home hero</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block font-medium text-foreground">Eyebrow</span>
          <input
            value={form.eyebrow}
            onChange={(e) => set("eyebrow", e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-foreground">Headline</span>
          <input
            value={form.headline}
            onChange={(e) => set("headline", e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2"
          />
        </label>
        <label className="text-sm sm:col-span-2">
          <span className="mb-1 block font-medium text-foreground">Description</span>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-foreground">Primary CTA label</span>
          <input
            value={form.primaryCtaLabel}
            onChange={(e) => set("primaryCtaLabel", e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-foreground">Primary CTA href</span>
          <input
            value={form.primaryCtaHref}
            onChange={(e) => set("primaryCtaHref", e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-foreground">Secondary CTA label</span>
          <input
            value={form.secondaryCtaLabel}
            onChange={(e) => set("secondaryCtaLabel", e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-foreground">Secondary CTA href</span>
          <input
            value={form.secondaryCtaHref}
            onChange={(e) => set("secondaryCtaHref", e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2"
          />
        </label>
      </div>

      <div className="space-y-3 rounded-lg border border-border bg-background/60 p-4">
        <p className="text-sm font-semibold text-foreground">Slider images</p>
        {form.sliderImages.slice(0, 3).map((img, i) => (
          <div key={i} className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              <span className="mb-1 block font-medium text-foreground">Image {i + 1} URL</span>
              <input
                value={img.src}
                onChange={(e) => {
                  const next = [...form.sliderImages];
                  next[i] = { ...next[i], src: e.target.value };
                  set("sliderImages", next);
                }}
                className="w-full rounded-md border border-border bg-surface px-3 py-2"
              />
            </label>
            <label className="text-sm">
              <span className="mb-1 block font-medium text-foreground">Image {i + 1} alt</span>
              <input
                value={img.alt}
                onChange={(e) => {
                  const next = [...form.sliderImages];
                  next[i] = { ...next[i], alt: e.target.value };
                  set("sliderImages", next);
                }}
                className="w-full rounded-md border border-border bg-surface px-3 py-2"
              />
            </label>
          </div>
        ))}
      </div>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      {ok ? <p className="text-sm text-brand">Saved and published.</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground disabled:opacity-60"
      >
        {pending ? "Saving…" : publish ? "Save & publish home hero" : "Save as draft"}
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

