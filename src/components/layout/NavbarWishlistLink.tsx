"use client";

import Link from "next/link";
import { IconHeart } from "@/components/icons/commerce";
import { useWishlist } from "@/components/wishlist/wishlist-context";

const iconButtonClass =
  "relative inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg p-2 text-muted-foreground transition-colors hover:bg-background hover:text-foreground md:min-h-9 md:min-w-9 md:rounded-md";

export function NavbarWishlistLink() {
  const { count } = useWishlist();

  return (
    <Link
      href="/shop/wishlist"
      className={iconButtonClass}
      aria-label={
        count > 0
          ? `Wishlist, ${count > 99 ? "99+" : count} saved items`
          : "Wishlist"
      }
    >
      <IconHeart className="size-6 md:size-5" filled={count > 0} />
      {count > 0 ? (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-brand-foreground">
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </Link>
  );
}
