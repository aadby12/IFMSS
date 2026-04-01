import Link from "next/link";
import { signOutAdmin } from "@/app/admin/actions";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/content", label: "Content" },
  { href: "/admin/media", label: "Media" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/quote-requests", label: "Quote requests" },
] as const;

export function AdminSidebar({ email }: { email: string }) {
  return (
    <aside className="flex w-full flex-col border-b border-white/10 bg-footer-bg text-footer-fg md:w-56 md:border-b-0 md:border-r">
      <div className="border-b border-white/10 px-4 py-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-footer-muted">
          IFMSS Admin
        </p>
        <p className="mt-1 truncate text-sm text-footer-fg" title={email}>
          {email}
        </p>
      </div>
      <nav className="flex flex-wrap gap-1 p-2 md:flex-col md:gap-0.5">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="rounded-md px-3 py-2 text-sm font-medium text-footer-muted transition-colors hover:bg-white/10 hover:text-footer-fg"
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto border-t border-white/10 p-2">
        <form action={signOutAdmin}>
          <button
            type="submit"
            className="w-full rounded-md px-3 py-2 text-left text-sm font-medium text-footer-muted transition-colors hover:bg-white/10 hover:text-footer-fg"
          >
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
