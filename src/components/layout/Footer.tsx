import Link from "next/link";
import { Container } from "@/components/layout/Container";
import {
  companyName,
  companyShortName,
  companyTagline,
  footerContact,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-footer-bg text-footer-fg">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-sm font-semibold tracking-wide text-footer-fg">
              {companyShortName}
            </p>
            <p className="mt-2 text-sm text-footer-muted">{companyName}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-footer-muted">
              {companyTagline}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-footer-fg">Company</h2>
            <ul className="mt-3 space-y-2 text-sm text-footer-muted">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-footer-fg"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-footer-fg"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="transition-colors hover:text-footer-fg"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  href="/shop/wishlist"
                  className="transition-colors hover:text-footer-fg"
                >
                  Wishlist
                </Link>
              </li>
              <li>
                <Link
                  href="/#regions"
                  className="transition-colors hover:text-footer-fg"
                >
                  Coverage
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-footer-fg"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-footer-fg">Contact</h2>
            <address className="mt-3 space-y-2 text-sm not-italic text-footer-muted">
              <p>
                <a
                  href={`mailto:${footerContact.email}`}
                  className="transition-colors hover:text-footer-fg"
                >
                  {footerContact.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${footerContact.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-footer-fg"
                >
                  {footerContact.phone}
                </a>
              </p>
              <p>
                {footerContact.addressLine1}
                <br />
                {footerContact.addressLine2}
              </p>
            </address>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-8 text-sm text-footer-muted">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span>
              © {new Date().getFullYear()} {companyShortName}. All rights
              reserved.
            </span>
            <span className="text-footer-muted/70" aria-hidden>
              ·
            </span>
            <Link
              href="/privacy"
              className="transition-colors hover:text-footer-fg"
            >
              Privacy
            </Link>
            <span className="text-footer-muted/70" aria-hidden>
              ·
            </span>
            <Link
              href="/terms"
              className="transition-colors hover:text-footer-fg"
            >
              Terms
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
