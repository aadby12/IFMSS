import Image from "next/image";
import Link from "next/link";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { marketingImages } from "@/lib/marketing-images";

type ShopPageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  totalProducts: number;
  totalCategories: number;
};

export function ShopPageHero({
  eyebrow,
  title,
  description,
  totalProducts,
  totalCategories,
}: ShopPageHeroProps) {
  return (
    <div className="relative">
      <div className="relative mx-auto overflow-hidden rounded-[1.75rem] border border-border/90 bg-muted shadow-[0_24px_60px_-26px_rgba(15,118,110,0.22)] ring-1 ring-brand/10">
        <Image
          src={marketingImages.cleaning.src}
          alt={marketingImages.cleaning.alt}
          fill
          priority
          className="object-cover object-[center_35%] lg:object-[center_28%]"
          sizes="(max-width: 1280px) 100vw, 72rem"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-background/15 via-background/60 to-background/95 lg:bg-gradient-to-r lg:from-background lg:via-background/88 lg:to-background/18"
          aria-hidden
        />
        <div className="relative grid min-h-[14.5rem] gap-5 p-5 sm:min-h-[15.5rem] sm:p-6 lg:min-h-[17rem] lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-end lg:gap-6 lg:p-8">
          <div className="flex max-w-2xl flex-col justify-end">
            <p>
              <EyebrowLabel>{eyebrow}</EyebrowLabel>
            </p>
            <h1 className="mt-2 text-balance text-[1.9rem] font-semibold tracking-tight text-foreground sm:text-[2.2rem] lg:text-[2.5rem]">
              {title}
            </h1>
            <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link
                href="#shop-catalog"
                className="inline-flex min-h-10 items-center justify-center rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground shadow-md shadow-brand/20 transition hover:bg-brand-muted"
              >
                Browse products
              </Link>
              <Link
                href="/contact#request-quote"
                className="inline-flex min-h-10 items-center justify-center rounded-xl border border-border/80 bg-surface/90 px-4 py-2.5 text-sm font-semibold text-foreground backdrop-blur-sm transition hover:bg-background"
              >
                Request sourcing help
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-muted-foreground">
              <span className="rounded-full border border-border/80 bg-surface/80 px-3 py-1.5 backdrop-blur-sm">
                Practical site supplies
              </span>
              <span className="rounded-full border border-border/80 bg-surface/80 px-3 py-1.5 backdrop-blur-sm">
                Fast category browsing
              </span>
              <span className="rounded-full border border-border/80 bg-surface/80 px-3 py-1.5 backdrop-blur-sm">
                Momo & Card checkout
              </span>
            </div>
          </div>

          <div className="hidden self-end lg:block lg:justify-self-end">
            <div className="rounded-2xl border border-white/15 bg-surface/88 p-4 shadow-[0_20px_45px_-24px_rgba(15,23,42,0.45)] backdrop-blur-md">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Browse at a glance
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-border/60 bg-background/70 p-3">
                  <p className="text-xl font-semibold tracking-tight text-foreground">
                    {totalProducts}
                  </p>
                  <p className="mt-1 text-[0.72rem] text-muted-foreground">Items live</p>
                </div>
                <div className="rounded-xl border border-border/60 bg-background/70 p-3">
                  <p className="text-xl font-semibold tracking-tight text-foreground">
                    {totalCategories}
                  </p>
                  <p className="mt-1 text-[0.72rem] text-muted-foreground">Browse groups</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
