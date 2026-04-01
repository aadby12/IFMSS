"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ProductSort } from "@/lib/products";

const OPTIONS: { value: ProductSort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "name-asc", label: "Name (A–Z)" },
  { value: "name-desc", label: "Name (Z–A)" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

type ShopSortMenuProps = {
  sort: ProductSort;
  onSortChange: (value: ProductSort) => void;
};

export function ShopSortMenu({ sort, onSortChange }: ShopSortMenuProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const current = OPTIONS.find((o) => o.value === sort) ?? OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const el = wrapRef.current;
    const onDoc = (e: MouseEvent) => {
      if (el && !el.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="relative w-full sm:w-56" ref={wrapRef}>
      <label
        id={`${id}-label`}
        htmlFor={`${id}-trigger`}
        className="block text-xs font-medium text-muted-foreground"
      >
        Sort by
      </label>
      <button
        id={`${id}-trigger`}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label`}
        onClick={() => setOpen((v) => !v)}
        className="mt-1.5 flex w-full items-center justify-between gap-2 rounded-xl border border-border/80 bg-surface px-3.5 py-2.5 text-left text-sm font-medium text-foreground shadow-sm outline-none transition-[border-color,box-shadow,transform] duration-200 hover:border-brand/25 focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/25 motion-safe:active:scale-[0.99] md:py-2.5"
      >
        <span className="min-w-0 truncate">{current.label}</span>
        <ChevronIcon open={open} />
      </button>

      <div
        role="listbox"
        aria-labelledby={`${id}-label`}
        className={`absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-2xl border border-border/80 bg-surface/95 p-1 shadow-[0_16px_48px_-12px_rgba(15,23,42,0.22)] shadow-black/10 ring-1 ring-black/[0.06] backdrop-blur-md motion-safe:origin-top motion-safe:transition-[opacity,transform] motion-safe:duration-200 motion-safe:ease-out ${
          open
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none scale-[0.97] opacity-0 motion-reduce:scale-100"
        }`}
      >
        <ul className="max-h-[min(320px,55vh)] overflow-y-auto py-1">
          {OPTIONS.map((o) => {
            const selected = o.value === sort;
            return (
              <li key={o.value} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    onSortChange(o.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center rounded-xl px-3 py-2.5 text-left text-sm transition-colors duration-150 ${
                    selected
                      ? "bg-brand/10 font-semibold text-brand"
                      : "text-foreground hover:bg-brand/[0.06] hover:text-brand"
                  }`}
                >
                  {o.label}
                  {selected ? (
                    <span className="ml-auto inline-flex size-1.5 shrink-0 rounded-full bg-brand" />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
      className={`size-5 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:duration-200 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}
