import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { companyShortName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${companyShortName} handles information when you use this website.`,
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="border-b border-border bg-surface py-section">
        <Container>
          <PageHeader
            eyebrow="Legal"
            title="Privacy"
            description="This page explains how we treat information collected through this site. Review with your legal adviser and replace with wording approved for your organisation."
          />
        </Container>
      </section>
      <section className="py-section" aria-label="Privacy policy detail">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                <strong className="text-foreground">Overview.</strong>{" "}
                {companyShortName} (“we”, “us”) respects your privacy. This
                policy describes the kinds of information we may collect when
                you browse or submit forms on this website, and how we use it.
              </p>
              <p>
                <strong className="text-foreground">Information we collect.</strong>{" "}
                You may provide contact details (name, email, phone) when you
                request a quote, send a message, or place a shop order. We also
                record routine technical data (such as page views) to understand
                how the site is used and to improve it.
              </p>
              <p>
                <strong className="text-foreground">Cookies and storage.</strong>{" "}
                We use cookies or similar technologies where needed for site
                features (for example, shopping cart or sign-in to the admin
                area). You can control cookies through your browser settings.
              </p>
              <p>
                <strong className="text-foreground">How we use information.</strong>{" "}
                We use submissions to respond to enquiries, process orders, and
                operate our business. Analytics help us see which pages are
                useful; we do not sell your personal data.
              </p>
              <p>
                <strong className="text-foreground">Retention and security.</strong>{" "}
                We keep information only as long as needed for the purposes
                above or as required by law, and we use reasonable safeguards
                appropriate to the nature of the data.
              </p>
              <p>
                <strong className="text-foreground">Your rights.</strong>{" "}
                Depending on applicable law, you may have rights to access,
                correct, or delete personal data we hold. Contact us using the
                details on the Contact page.
              </p>
              <p>
                <strong className="text-foreground">Changes.</strong> We may
                update this page from time to time. The “last updated” note
                below should be revised when you publish substantive changes.
              </p>
              <p className="text-xs text-muted-foreground">
                Last updated: March 2026 — replace with your approved policy and
                date.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
