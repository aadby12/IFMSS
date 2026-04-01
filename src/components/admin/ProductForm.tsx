"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { saveProductAction } from "@/actions/shop-admin";
import { fieldClassName } from "@/components/contact/form-input-styles";

export type ProductFormInitial = {
  id?: string;
  category_id: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  price_ghs: number;
  price_label: string;
  badge: "" | "New" | "Popular";
  is_active: boolean;
  /** Site path (e.g. /images/x.png) or https URL; empty hides photo. */
  image_url: string;
};

type ProductFormProps = {
  initial: ProductFormInitial;
  categories: { id: string; name: string }[];
};

export function ProductForm({ initial, categories }: ProductFormProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState(initial);

  return (
    <form
      className="mx-auto max-w-2xl space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        startTransition(async () => {
          const res = await saveProductAction({
            id: form.id,
            category_id: form.category_id,
            slug: form.slug.trim(),
            name: form.name.trim(),
            summary: form.summary.trim(),
            description: form.description.trim(),
            price_ghs: form.price_ghs,
            price_label: form.price_label.trim(),
            badge: form.badge === "" ? null : form.badge,
            is_active: form.is_active,
            image_url: form.image_url.trim() || undefined,
          });
          if (!res.ok) {
            setError(res.error);
            return;
          }
          if (!form.id) {
            router.push("/admin/products");
          } else {
            router.refresh();
          }
        });
      }}
    >
      {error ? (
        <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      ) : null}

      <div>
        <label
          htmlFor="pf-category"
          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        >
          Category
        </label>
        <select
          id="pf-category"
          required
          value={form.category_id}
          onChange={(e) =>
            setForm((f) => ({ ...f, category_id: e.target.value }))
          }
          className={`mt-1.5 ${fieldClassName()}`}
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="pf-slug"
          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        >
          Slug (URL)
        </label>
        <input
          id="pf-slug"
          required
          value={form.slug}
          onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
          className={`mt-1.5 font-mono text-sm ${fieldClassName()}`}
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
        />
      </div>

      <div>
        <label
          htmlFor="pf-name"
          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        >
          Name
        </label>
        <input
          id="pf-name"
          required
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          className={`mt-1.5 ${fieldClassName()}`}
        />
      </div>

      <div>
        <label
          htmlFor="pf-image-url"
          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        >
          Image URL (optional)
        </label>
        <input
          id="pf-image-url"
          type="text"
          inputMode="text"
          value={form.image_url}
          onChange={(e) =>
            setForm((f) => ({ ...f, image_url: e.target.value }))
          }
          className={`mt-1.5 font-mono text-sm ${fieldClassName()}`}
          placeholder="/images/product.png or https://…"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Use a path in <code className="rounded bg-background px-1">public/</code> or a
          direct https link (e.g. Supabase Storage).
        </p>
      </div>

      <div>
        <label
          htmlFor="pf-summary"
          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        >
          Summary
        </label>
        <textarea
          id="pf-summary"
          required
          rows={3}
          value={form.summary}
          onChange={(e) =>
            setForm((f) => ({ ...f, summary: e.target.value }))
          }
          className={`mt-1.5 ${fieldClassName()}`}
        />
      </div>

      <div>
        <label
          htmlFor="pf-description"
          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        >
          Description
        </label>
        <textarea
          id="pf-description"
          required
          rows={8}
          value={form.description}
          onChange={(e) =>
            setForm((f) => ({ ...f, description: e.target.value }))
          }
          className={`mt-1.5 ${fieldClassName()}`}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="pf-price"
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            Price (GHS, numeric)
          </label>
          <input
            id="pf-price"
            type="number"
            required
            min={0}
            step={0.01}
            value={form.price_ghs}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                price_ghs: Number.parseFloat(e.target.value) || 0,
              }))
            }
            className={`mt-1.5 ${fieldClassName()}`}
          />
        </div>
        <div>
          <label
            htmlFor="pf-price-label"
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            Price label
          </label>
          <input
            id="pf-price-label"
            required
            value={form.price_label}
            onChange={(e) =>
              setForm((f) => ({ ...f, price_label: e.target.value }))
            }
            className={`mt-1.5 ${fieldClassName()}`}
            placeholder="GH₵ 120"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="pf-badge"
          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        >
          Badge
        </label>
        <select
          id="pf-badge"
          value={form.badge}
          onChange={(e) =>
            setForm((f) => ({
              ...f,
              badge: e.target.value as ProductFormInitial["badge"],
            }))
          }
          className={`mt-1.5 ${fieldClassName()}`}
        >
          <option value="">None</option>
          <option value="New">New</option>
          <option value="Popular">Popular</option>
        </select>
      </div>

      <label className="flex items-center gap-2 text-sm text-foreground">
        <input
          type="checkbox"
          checked={form.is_active}
          onChange={(e) =>
            setForm((f) => ({ ...f, is_active: e.target.checked }))
          }
          className="size-4 rounded border-border text-brand focus:ring-brand"
        />
        Visible on storefront
      </label>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand px-6 py-2.5 text-sm font-semibold text-brand-foreground shadow-sm hover:bg-brand-muted disabled:opacity-60"
      >
        {pending ? "Saving…" : form.id ? "Save changes" : "Create product"}
      </button>
    </form>
  );
}
