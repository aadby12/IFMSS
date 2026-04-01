import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function ProductNotFound() {
  return (
    <div className="flex flex-1 flex-col py-section">
      <Container className="max-w-xl">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Product not found
        </h1>
        <p className="mt-3 text-muted-foreground">
          That product is not in the mock catalog.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex font-semibold text-brand underline-offset-2 hover:underline"
        >
          Back to all products
        </Link>
      </Container>
    </div>
  );
}
