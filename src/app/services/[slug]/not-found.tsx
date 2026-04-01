import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function ServiceNotFound() {
  return (
    <div className="flex flex-1 flex-col py-section">
      <Container>
        <h1 className="text-2xl font-semibold text-foreground">
          Service not found
        </h1>
        <p className="mt-3 text-muted-foreground">
          That service does not exist or may have moved.
        </p>
        <Link
          href="/services"
          className="mt-6 inline-flex text-sm font-semibold text-brand underline-offset-2 hover:underline"
        >
          View all services
        </Link>
      </Container>
    </div>
  );
}
