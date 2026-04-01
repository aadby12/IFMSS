import Link from "next/link";
import { ProductMedia } from "@/components/products/ProductMedia";
import { ProductWishlistButton } from "@/components/wishlist/ProductWishlistButton";
import type { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
  className?: string;
  /** When set, subtle staggered entrance on the shop grid (reduced-motion safe). */
  listIndex?: number;
};

export function ProductCard({
  product,
  className = "",
  listIndex,
}: ProductCardProps) {
  const { slug, name, summary, priceLabel, badge, imageUrl } = product;
  const staggerDelay =
    listIndex !== undefined
      ? `${Math.min(listIndex, 18) * 42}ms`
      : undefined;
  const riseClass =
    listIndex !== undefined ? "motion-safe:animate-card-rise" : "";

  return (
    <article
      className={`group/surface flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border/55 bg-surface/95 shadow-[0_14px_40px_-28px_rgba(15,23,42,0.3)] ring-1 ring-black/[0.04] transition-[box-shadow,transform,border-color] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-brand/20 motion-safe:hover:shadow-[0_22px_56px_-22px_rgba(15,118,110,0.26)] md:rounded-[1.7rem] ${riseClass} ${className}`.trim()}
      style={
        staggerDelay !== undefined
          ? { animationDelay: staggerDelay }
          : undefined
      }
    >
      <div className="relative shrink-0">
        <Link
          href={`/shop/product/${slug}`}
          className="group/card flex h-full flex-col outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
        >
          <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-b from-muted/40 to-muted">
            <ProductMedia
              src={imageUrl}
              alt={name}
              fill
              sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, (max-width: 1439px) 25vw, 22vw"
              imgClassName="transition duration-500 ease-out motion-safe:group-hover/card:scale-[1.05]"
            />
            {badge ? (
              <span className="absolute left-3 top-3 z-[1] rounded-full bg-surface/92 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-brand shadow-sm ring-1 ring-border/60 backdrop-blur-md sm:text-xs sm:font-semibold sm:normal-case sm:tracking-normal">
                {badge}
              </span>
            ) : null}
          </div>
          <div className="flex flex-1 flex-col justify-between space-y-3 p-3.5 sm:p-4">
            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold leading-snug tracking-tight text-foreground line-clamp-2 group-hover/card:text-brand sm:text-[0.98rem]">
                {name}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2 sm:text-sm">
                {summary}
              </p>
            </div>
            <div className="pt-1">
              <p className="text-sm font-bold tabular-nums tracking-tight text-foreground sm:text-base">
                {priceLabel}
              </p>
            </div>
          </div>
        </Link>
        <ProductWishlistButton
          slug={slug}
          name={name}
          className="absolute right-2 top-2 z-20 shadow-md transition-transform duration-200 motion-safe:group-hover/surface:scale-105"
        />
      </div>
    </article>
  );
}
