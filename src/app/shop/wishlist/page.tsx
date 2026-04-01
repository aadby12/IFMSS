import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { WishlistPageClient } from "@/components/wishlist/WishlistPageClient";
import { ds } from "@/lib/design-system";
import { companyShortName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wishlist",
  description: `${companyShortName} — products you saved on this device.`,
};

export default async function ShopWishlistPage() {
  return (
    <div className="flex flex-1 flex-col">
      <section
        className={`border-b border-border bg-background ${ds.shopSectionY}`}
      >
        <Container>
          <header className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Shop
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Wishlist
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Items you save with the heart are stored in this browser only.
              Sign-in–based wishlists can be added later.
            </p>
          </header>
        </Container>
      </section>
      <section className={ds.shopSectionY} aria-label="Wishlist products">
        <Container>
          <WishlistPageClient />
        </Container>
      </section>
    </div>
  );
}
