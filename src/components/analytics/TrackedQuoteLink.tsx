"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackPublicEvent } from "@/actions/analytics";
import {
  buttonLinkVariants,
  type ButtonLinkVariant,
} from "@/components/ui/button-link-variants";

type TrackedQuoteLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonLinkVariant;
  className?: string;
};

/** Fires `quote_button_click` before navigation (non-blocking). */
export function TrackedQuoteLink({
  href,
  children,
  variant = "primary",
  className = "",
}: TrackedQuoteLinkProps) {
  return (
    <Link
      href={href}
      onClick={() => {
        void trackPublicEvent("quote_button_click");
      }}
      className={`inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2.5 text-center text-sm font-semibold transition-all duration-200 motion-safe:active:scale-[0.98] ${buttonLinkVariants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
