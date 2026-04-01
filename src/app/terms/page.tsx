import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { companyShortName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: `Terms for using the ${companyShortName} website and shop.`,
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="border-b border-border bg-surface py-section">
        <Container>
          <PageHeader
            eyebrow="Legal"
            title="Terms of use"
            description="General terms for visitors and customers using this site. Have these reviewed by qualified counsel before relying on them in disputes."
          />
        </Container>
      </section>
      <section className="py-section" aria-label="Terms of use detail">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                <strong className="text-foreground">Agreement.</strong> By using
                this website you agree to these terms. If you do not agree, do
                not use the site.
              </p>
              <p>
                <strong className="text-foreground">Information.</strong>{" "}
                Content here is for general information. It is not professional
                advice; obtain advice specific to your situation where needed.
              </p>
              <p>
                <strong className="text-foreground">Shop orders.</strong>{" "}
                Product listings, prices, and availability may change. Orders
                placed through the checkout flow are subject to confirmation by{" "}
                {companyShortName}. We will contact you regarding payment and
                delivery as described at checkout.
              </p>
              <p>
                <strong className="text-foreground">Limitation of liability.</strong>{" "}
                To the extent permitted by law, we are not liable for indirect
                or consequential loss arising from use of this site. Nothing
                here excludes liability that cannot be excluded by law.
              </p>
              <p>
                <strong className="text-foreground">Links.</strong> Third-party
                sites linked from this website are not under our control; their
                terms and privacy practices apply to you there.
              </p>
              <p>
                <strong className="text-foreground">Governing law.</strong>{" "}
                These terms are governed by the laws of Ghana, unless you and
                we agree otherwise in a written contract.
              </p>
              <p className="text-xs text-muted-foreground">
                Last updated: March 2026 — replace with counsel-approved terms
                and date.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
