"use client";

import { useState, useTransition } from "react";
import { createMediaAsset } from "@/app/admin/cms-actions";

export function CmsMediaCreateForm() {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const [title, setTitle] = useState("");
  const [altText, setAltText] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [mimeType, setMimeType] = useState("");
  const [tagsCsv, setTagsCsv] = useState("");

  return (
    <form
      className="space-y-3 rounded-xl border border-border bg-surface p-4 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        setOk(false);
        startTransition(async () => {
          const res = await createMediaAsset({
            title,
            altText,
            fileUrl,
            mimeType,
            tagsCsv,
          });
          if (!res.ok) {
            setError(res.error);
            return;
          }
          setOk(true);
          setTitle("");
          setAltText("");
          setFileUrl("");
          setMimeType("");
          setTagsCsv("");
        });
      }}
    >
      <h2 className="text-lg font-semibold text-foreground">Add media asset</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-md border border-border bg-background px-3 py-2"
        />
        <input
          placeholder="Public URL (https://...)"
          value={fileUrl}
          onChange={(e) => setFileUrl(e.target.value)}
          className="rounded-md border border-border bg-background px-3 py-2"
        />
        <input
          placeholder="Alt text"
          value={altText}
          onChange={(e) => setAltText(e.target.value)}
          className="rounded-md border border-border bg-background px-3 py-2"
        />
        <input
          placeholder="Mime type (optional)"
          value={mimeType}
          onChange={(e) => setMimeType(e.target.value)}
          className="rounded-md border border-border bg-background px-3 py-2"
        />
        <input
          placeholder="Tags csv: hero,shop,services"
          value={tagsCsv}
          onChange={(e) => setTagsCsv(e.target.value)}
          className="rounded-md border border-border bg-background px-3 py-2 sm:col-span-2"
        />
      </div>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      {ok ? <p className="text-sm text-brand">Media asset saved.</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground disabled:opacity-60"
      >
        {pending ? "Saving…" : "Create media asset"}
      </button>
    </form>
  );
}

