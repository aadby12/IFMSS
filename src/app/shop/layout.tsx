import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="border-b border-border bg-surface">
        <Container className="py-2 sm:py-2.5">
          <nav
            aria-label="Shop sections"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm"
          >
            <Link
              href="/shop"
              className="rounded-md px-2 py-1 font-medium text-brand transition-colors hover:bg-brand/5"
            >
              All products
            </Link>
          </nav>
        </Container>
      </div>
      {children}
    </>
  );
}
