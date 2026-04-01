import Link from "next/link";
import type { ReactNode } from "react";
import {
  buttonLinkVariants,
  type ButtonLinkVariant,
} from "@/components/ui/button-link-variants";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonLinkVariant;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2.5 text-center text-sm font-semibold transition-all duration-200 motion-safe:active:scale-[0.98] ${buttonLinkVariants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
