import Link from "next/link";

export default function AdminContentPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Content CMS</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage homepage and services content blocks.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/content/home"
          className="rounded-xl border border-border bg-surface p-5 shadow-sm transition-colors hover:border-brand/35 hover:bg-background/70"
        >
          <h2 className="font-semibold text-foreground">Home page</h2>
          <p className="mt-1 text-sm text-muted-foreground">Hero slider and CTA content</p>
        </Link>
        <Link
          href="/admin/content/services"
          className="rounded-xl border border-border bg-surface p-5 shadow-sm transition-colors hover:border-brand/35 hover:bg-background/70"
        >
          <h2 className="font-semibold text-foreground">Services page</h2>
          <p className="mt-1 text-sm text-muted-foreground">Services hero banner copy/image</p>
        </Link>
      </div>
    </div>
  );
}

