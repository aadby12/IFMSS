import Link from "next/link";
import { verifyPaystackPaymentForRender } from "@/actions/checkout";
import { Container } from "@/components/layout/Container";

type PageProps = {
  searchParams: Promise<{ reference?: string; trxref?: string }>;
};

export default async function PaystackCallbackPage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const reference = sp.reference ?? sp.trxref ?? "";
  const result = await verifyPaystackPaymentForRender(reference);

  return (
    <div className="flex flex-1 flex-col py-section">
      <Container className="max-w-xl">
        {result.ok && result.status === "paid" ? (
          <div className="space-y-3 rounded-xl border border-border bg-surface p-6 shadow-sm">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Payment successful
            </h1>
            <p className="text-sm text-muted-foreground">
              Your payment was confirmed. Your order has been marked as confirmed.
            </p>
            {result.orderId ? (
              <p className="text-sm text-muted-foreground">
                Order reference:{" "}
                <span className="font-mono text-foreground">{result.orderId}</span>
              </p>
            ) : null}
            <Link
              href="/shop"
              className="inline-flex min-h-10 items-center justify-center rounded-md bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground"
            >
              Continue shopping
            </Link>
            <p className="text-xs text-muted-foreground">
              Need help? Contact support and share your order reference.
            </p>
          </div>
        ) : (
          <div className="space-y-3 rounded-xl border border-border bg-surface p-6 shadow-sm">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Payment not completed
            </h1>
            <p className="text-sm text-muted-foreground">
              {result.error ??
                "We could not confirm your payment. If your card was charged, contact support with your reference."}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex min-h-10 items-center justify-center rounded-md bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground"
              >
                Back to shop
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-10 items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-semibold text-foreground"
              >
                Contact support
              </Link>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}

