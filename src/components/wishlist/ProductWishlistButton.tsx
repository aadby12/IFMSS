"use client";

import { IconHeart } from "@/components/icons/commerce";
import { useWishlist } from "@/components/wishlist/wishlist-context";

type ProductWishlistButtonProps = {
  slug: string;
  name: string;
  className?: string;
};

export function ProductWishlistButton({
  slug,
  name,
  className = "",
}: ProductWishlistButtonProps) {
  const { has, toggle } = useWishlist();
  const active = has(slug);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
      }}
      className={`inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface/95 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:border-brand/40 hover:bg-background hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${className}`}
      aria-label={active ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      aria-pressed={active}
    >
      <IconHeart className="size-5" filled={active} />
    </button>
  );
}
