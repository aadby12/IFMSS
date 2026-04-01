export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  benefits: string[];
  cta: {
    label: string;
    href: string;
  };
  /** Optional `public/` path for listing + detail imagery. */
  image?: string;
  imageAlt?: string;
};

const services = [
  {
    slug: "hard-facilities-management",
    title: "Hard facilities management",
    summary:
      "Planned maintenance, M&E support, and asset care to keep buildings safe, compliant, and operational.",
    description:
      "IFMSS plans and delivers technical maintenance for building systems and fabric — from electrical and mechanical assets to statutory inspections. Work is scheduled around your operations, documented clearly, and aligned to agreed SLAs so you can demonstrate duty of care and reduce unplanned downtime.",
    benefits: [
      "Preventive maintenance plans tailored to asset registers and risk",
      "Coordinated access, permits, and safe systems of work",
      "Clear work orders, completion evidence, and audit trails",
      "Escalation paths for urgent defects and out-of-hours cover (by scope)",
      "Reporting that supports board and operational reviews",
    ],
    cta: { label: "Discuss hard FM scope", href: "/contact#request-quote" },
    image: "/images/06-artisans-trades-team.png",
    imageAlt:
      "Skilled trades and technical team collaborating on maintenance in a modern building environment.",
  },
  {
    slug: "soft-services-cleaning",
    title: "Soft services & cleaning",
    summary:
      "Professional cleaning, hygiene, and front-of-house support for offices, retail, healthcare-style settings, and industrial sites.",
    description:
      "Our soft services teams focus on consistent standards, supervision, and quality checks — not just headcount. We align frequencies, methods, and products to your site type, footfall, and brand expectations, with visible management presence and structured replacements for absence or peak demand.",
    benefits: [
      "Supervised teams with training, PPE, and site inductions",
      "Checklists and quality audits with corrective actions",
      "Flexible schedules for shifts, events, and seasonal peaks",
      "Hygiene-focused programmes where higher standards apply",
      "Single point of contact alongside your hard FM delivery",
    ],
    cta: {
      label: "Request a cleaning proposal",
      href: "/contact#request-quote",
    },
    image: "/images/02-cleaning-services-office.png",
    imageAlt:
      "Professional cleaning team maintaining a bright modern office — surfaces, floors, and equipment.",
  },
  {
    slug: "security-access",
    title: "Security & access control",
    summary:
      "Trained officers, patrols, reception support, and access processes aligned to your risk profile and operating hours.",
    description:
      "Security is integrated with how your site actually runs — visitor flows, contractor access, and after-hours rules. We design rosters, post orders, and handover discipline so coverage is dependable, incidents are logged, and your people feel safe without an overt “heavy” presence unless your context requires it.",
    benefits: [
      "Risk-aligned post orders and clear escalation procedures",
      "Visitor, contractor, and vehicle processes where required",
      "Incident logging and periodic review with your stakeholders",
      "Options for static, mobile patrols, and event support",
      "Coordination with cleaning and technical teams on shared sites",
    ],
    cta: {
      label: "Review security requirements",
      href: "/contact#request-quote",
    },
    image: "/images/09-team-trust-office.png",
    imageAlt:
      "Professional team in a corporate setting — representing disciplined, people-centred security delivery.",
  },
  {
    slug: "landscaping-grounds",
    title: "Landscaping & grounds care",
    summary:
      "Exterior upkeep, green spaces, and seasonal programmes that protect curb appeal, safety, and visitor experience.",
    description:
      "Grounds and landscape maintenance reduces slip/trip risk, preserves first impressions, and supports biodiversity where appropriate. IFMSS programmes mowing, edging, planting cycles, irrigation checks, and litter control with seasonal adjustments for weather and site events.",
    benefits: [
      "Planned seasonal works and reactive repairs for minor defects",
      "Site-appropriate equipment and safe working near the public",
      "Coordination with waste and security on shared perimeters",
      "Optional enhancements for entrances and visitor zones",
      "Reporting on visits, tasks completed, and recommendations",
    ],
    cta: { label: "Plan grounds maintenance", href: "/contact#request-quote" },
    image: "/images/04-landscaping-gardening.png",
    imageAlt:
      "Grounds specialist maintaining landscaped areas and greenery outside a modern property.",
  },
  {
    slug: "waste-environmental",
    title: "Waste & environmental services",
    summary:
      "Segregation support, collection coordination, and vendor alignment to keep sites tidy and compliant with local expectations.",
    description:
      "Waste handling affects hygiene, pests, and reputation. We structure bin points, signage, collection rhythms, and contractor handoffs so general, recyclable, and specialist streams are managed predictably — particularly important on multi-tenant and industrial footprints.",
    benefits: [
      "Clear waste plans per zone with responsibilities defined",
      "Coordination with approved collectors and site rules",
      "Housekeeping alignment with cleaning teams",
      "Support for audits and improvement actions",
      "Scalable model as occupancy or production changes",
    ],
    cta: { label: "Talk to us about waste", href: "/contact#request-quote" },
    image: "/images/03-pest-control-technician.png",
    imageAlt:
      "Environmental and hygiene control — technician in protective gear with professional equipment in a commercial space.",
  },
  {
    slug: "helpdesk-small-works",
    title: "Helpdesk & small works",
    summary:
      "A controlled front door for requests, triage, and minor repairs so issues are captured once and closed with evidence.",
    description:
      "Even strong FM delivery fails when requests are lost in chat threads. IFMSS can operate or support a helpdesk model that categorises work, prioritises risk, routes to the right trade, and confirms completion — ideal as a bridge between your internal customers and field teams.",
    benefits: [
      "Consistent intake channels and priority rules",
      "Triage that separates urgent safety issues from routine tasks",
      "Tracking IDs and status visibility for requestors (by agreement)",
      "Small works executed safely with quotes where required",
      "Management information on volumes, repeat issues, and trends",
    ],
    cta: {
      label: "Design a helpdesk with IFMSS",
      href: "/contact#request-quote",
    },
    image: "/images/10-customer-service-headset.png",
    imageAlt:
      "Helpdesk and service desk professional assisting clients with a friendly, organised response.",
  },
];

export function getAllServices(): Service[] {
  return services;
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
