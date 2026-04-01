import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { QuoteForm } from "@/components/contact/QuoteForm";
import { marketingImages } from "@/lib/marketing-images";
import { footerContact, companyShortName } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact | ${companyShortName}`,
  description:
    "Contact IFMSS for facilities management enquiries, quotes, and regional coverage across Ghana.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="border-b border-border bg-surface py-section">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_min(20rem,38%)] lg:gap-14">
            <PageHeader
              eyebrow="Get in touch"
              title="Contact IFMSS"
              description="Reach our team for quotes, mobilisation planning, or general enquiries. We will respond with a clear next step."
            />
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-muted shadow-md ring-1 ring-border/50 lg:max-w-none">
              <Image
                src={marketingImages.customerService.src}
                alt={marketingImages.customerService.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 20rem"
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-section" aria-label="Contact options">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 lg:items-start">
            <div className="rounded-xl border border-border bg-background/80 p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-foreground">
                Direct contact
              </h2>
              <dl className="mt-6 space-y-5 text-sm">
                <div>
                  <dt className="font-medium text-muted-foreground">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${footerContact.email}`}
                      className="font-medium text-brand underline-offset-2 hover:underline"
                    >
                      {footerContact.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-muted-foreground">Phone</dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${footerContact.phone.replace(/\s/g, "")}`}
                      className="font-medium text-brand underline-offset-2 hover:underline"
                    >
                      {footerContact.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-muted-foreground">
                    Address
                  </dt>
                  <dd className="mt-1 text-foreground">
                    {footerContact.addressLine1}
                    <br />
                    {footerContact.addressLine2}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-muted-foreground">Hours</dt>
                  <dd className="mt-1 text-foreground">
                    Monday – Friday, 08:00 – 17:00 GMT
                    <span className="block text-muted-foreground">
                      Out-of-hours escalation by contract.
                    </span>
                  </dd>
                </div>
              </dl>
              <p className="mt-8 text-sm text-muted-foreground">
                Need pricing? Use the{" "}
                <a
                  href="#request-quote"
                  className="font-semibold text-brand underline-offset-2 hover:underline"
                >
                  request a quote
                </a>{" "}
                form below.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-6 shadow-sm sm:p-8">
              <h2 className="text-lg font-semibold text-foreground" id="enquiry">
                Send an enquiry
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                General questions, introductions, or follow-up — we will get back
                to you shortly.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="request-quote"
        className="border-t border-border bg-background/40 py-section scroll-mt-24"
        aria-labelledby="quote-heading"
      >
        <Container>
          <div className="mx-auto max-w-3xl rounded-xl border border-border bg-surface p-6 shadow-sm sm:p-8">
            <h2
              id="quote-heading"
              className="text-xl font-semibold text-foreground sm:text-2xl"
            >
              Request a quote
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Tell us about your property and the services you need. Fields
              marked with * are required.
            </p>
            <div className="mt-8">
              <QuoteForm />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
