import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { companyShortName } from "@/lib/site";

export const metadata: Metadata = {
  title: `Regions served | ${companyShortName}`,
  description:
    "IFMSS facilities management coverage across Ghana — Greater Accra, Ashanti, Western & Central, and more.",
};

export default function RegionsPage() {
  redirect("/#regions");
}
