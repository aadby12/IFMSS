import { getAllServices } from "@/lib/services";

export const propertyTypeOptions = [
  { value: "", label: "Select property type" },
  { value: "office", label: "Office" },
  { value: "retail", label: "Retail" },
  { value: "industrial", label: "Industrial / warehouse" },
  { value: "institutional", label: "Institutional" },
  { value: "mixed-use", label: "Mixed-use" },
  { value: "other", label: "Other" },
] as const;

export function getServiceSelectOptions() {
  const services = getAllServices();
  return [
    { value: "", label: "Select service needed" },
    ...services.map((s) => ({ value: s.slug, label: s.title })),
    { value: "multiple", label: "Multiple services" },
    { value: "unsure", label: "Not sure yet — advise me" },
  ];
}
