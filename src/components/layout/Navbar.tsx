"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { useCart } from "@/components/cart/cart-context";
import { IconCart } from "@/components/icons/commerce";
import { Container } from "@/components/layout/Container";
import { NavbarWishlistLink } from "@/components/layout/NavbarWishlistLink";
import {
  companyShortName,
  logoPath,
  navLinks,
} from "@/lib/site";

const cartIconButtonClass =
  "relative inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg p-2 text-muted-foreground transition-colors hover:bg-background hover:text-foreground md:min-h-9 md:min-w-9 md:rounded-md";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const { totalQuantity, toggleCart } = useCart();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 shadow-sm backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 md:h-[4.25rem]">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-foreground transition-opacity hover:opacity-90"
            onClick={() => setOpen(false)}
          >
            <Image
              src={logoPath}
              alt=""
              width={36}
              height={36}
              className="shrink-0 rounded-md"
              aria-hidden
              priority
            />
            <span className="font-semibold tracking-tight text-foreground">
              <span className="sm:hidden">{companyShortName}</span>
              <span className="hidden sm:inline">
                Imperial Facilities Management
              </span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Primary"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <div className="ml-1 flex items-center gap-0.5 border-l border-border pl-2">
              <NavbarWishlistLink />
              <button
                type="button"
                onClick={toggleCart}
                className={cartIconButtonClass}
                aria-label={`Shopping cart${totalQuantity > 0 ? `, ${totalQuantity} items` : ""}`}
              >
                <IconCart className="size-5" />
                {totalQuantity > 0 ? (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-brand-foreground">
                    {totalQuantity > 99 ? "99+" : totalQuantity}
                  </span>
                ) : null}
              </button>
            </div>
          </nav>

          <div className="flex items-center gap-0.5 md:hidden">
            <NavbarWishlistLink />
            <button
              type="button"
              onClick={toggleCart}
              className={`${cartIconButtonClass} text-foreground`}
              aria-label={`Shopping cart${totalQuantity > 0 ? `, ${totalQuantity} items` : ""}`}
            >
              <IconCart className="size-6" />
              {totalQuantity > 0 ? (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-brand-foreground">
                  {totalQuantity > 99 ? "99+" : totalQuantity}
                </span>
              ) : null}
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-foreground"
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              {open ? (
                <svg
                  className="size-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="size-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </Container>

      <div
        id={panelId}
        className={`border-t border-border bg-surface md:hidden ${open ? "block" : "hidden"}`}
        role="region"
        aria-label="Mobile navigation"
      >
        <Container className="py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-background"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </Container>
      </div>
    </header>
  );
}
