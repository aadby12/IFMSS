export const companyName =
  "Imperial Facilities Management & Support Services";
export const companyShortName = "IFMSS";
export const companyTagline =
  "Professional facilities management and support across Ghana.";

/** Expected logo asset: place a file at this path in `public/` when ready. */
export const logoPath = "/logo.svg";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** Override via `NEXT_PUBLIC_CONTACT_EMAIL` / `NEXT_PUBLIC_CONTACT_PHONE` when you go live. */
export const footerContact = {
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "info@ifmss.example.com",
  phone:
    process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "+233 XX XXX XXXX",
  addressLine1: "Accra, Greater Accra Region",
  addressLine2: "Ghana",
} as const;
