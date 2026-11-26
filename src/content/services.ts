/** Canonical ITS service names, order, routes, and short navigation copy. */
export const coreServices = [
  {
    key: "managed-operations",
    label: "Managed Operations",
    href: "/services/operations",
    subtext: "Engineering-led management of people, processes, quality and KPIs.",
  },
  {
    key: "staffing",
    label: "Staffing & Workforce Management",
    href: "/services/workforce-solutions",
    subtext: "Staffing for logistics, warehouse, manufacturing and professional roles.",
  },
  {
    key: "direct-hire",
    label: "Direct Placement",
    href: "/services/direct-hire",
    subtext: "Executive, professional, technical and bilingual talent.",
  },
  {
    key: "market-entry",
    label: "U.S. Market Entry",
    href: "/services/global-business-support",
    subtext: "Workforce planning, facility support and U.S. operational setup.",
  },
  {
    key: "automation",
    label: "Automation Solutions",
    href: "/services/automation-solutions",
    subtext: "Refurbishment-process automation and AMR robots in our facility.",
  },
] as const;

export type CoreServiceKey = (typeof coreServices)[number]["key"];
