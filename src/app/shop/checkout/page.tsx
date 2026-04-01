import { CheckoutPageClient } from "@/components/cart/CheckoutPageClient";
import { Container } from "@/components/layout/Container";

export default function ShopCheckoutPage() {
  return (
    <div className="flex flex-1 flex-col py-section">
      <Container>
        <CheckoutPageClient />
      </Container>
    </div>
  );
}
