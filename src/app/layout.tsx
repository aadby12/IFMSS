import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import { CartShell } from "@/components/cart/CartShell";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { companyName, companyShortName } from "@/lib/site";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = getSiteUrl();
const defaultDescription =
  "Imperial Facilities Management & Support Services — professional facilities management and support services in Ghana.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${companyShortName} | ${companyName}`,
    template: `%s | ${companyShortName}`,
  },
  description: defaultDescription,
  openGraph: {
    type: "website",
    locale: "en_GH",
    siteName: companyShortName,
    title: `${companyShortName} | ${companyName}`,
    description: defaultDescription,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${companyShortName} | ${companyName}`,
    description: defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <CartShell>
          <PageViewTracker />
          <Navbar />
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer />
        </CartShell>
      </body>
    </html>
  );
}
