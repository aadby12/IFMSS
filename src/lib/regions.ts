export type Region = {
  name: string;
  detail: string;
  description: string;
};

export const regions: readonly Region[] = [
  {
    name: "Greater Accra",
    detail: "Head office & metro coverage",
    description:
      "Our core response footprint covers Accra and surrounding municipalities, supporting daily operations, mobilisations, and management visits without long travel friction.",
  },
  {
    name: "Ashanti Region",
    detail: "Kumasi and surrounding hubs",
    description:
      "Programmes for Kumasi and nearby industrial and commercial hubs, with scheduled service routes and agreed escalation contacts for regional stakeholders.",
  },
  {
    name: "Western & Central",
    detail: "Industrial and coastal corridors",
    description:
      "Coverage aligned to industrial estates, ports-linked logistics, and coastal facilities — scoped around safety requirements, shift patterns, and contractor coordination.",
  },
  {
    name: "Eastern & Volta",
    detail: "By arrangement",
    description:
      "Select clients and service bundles can be supported where travel, lodging, and specialist skills are planned in advance — ideal for phased rollouts.",
  },
  {
    name: "Northern Ghana",
    detail: "Select programmes",
    description:
      "We evaluate climate, logistics, and local supply carefully before mobilising — typically for longer-term contracts with clear governance and KPIs.",
  },
] as const;

export const regionsPageIntro = {
  title: "Regions we serve",
  description:
    "IFMSS is built for Ghana-wide delivery where the scope, risk profile, and contract structure support consistent service quality. Below is how we typically organise coverage — final footprints are always agreed in writing with each client.",
};
