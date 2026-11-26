/**
 * Industries page content.
 *
 * Scope rules from the owner brief: warehouse and forklift staffing is a
 * labor service, not automation. Automation means equipment applied in the
 * mobile-device refurbishment process and the AMR robots operating in that
 * facility. TODO(owner): review every description before publishing.
 */

export type IndustryKey =
  | "electronics"
  | "logistics"
  | "manufacturing"
  | "automation"
  | "semiconductor";

export const industriesHero = {
  eyebrow: "Industries",
  headline: ["One Operating Model,", "Four Kinds of Floor."],
  copy: "ITS works where people, process and technology meet. The engagement model is the same in every one of them; what changes is the work on the floor.",
  cta: { label: "Talk to Our Team", href: "/contact" },
  image: "/images/who-warehouse.jpeg",
  imageAlt: "An ITS operations floor with staged inventory and work stations",
  callout: { value: "5", label: "industries we operate in today" },
};

export const industries: {
  id: IndustryKey;
  name: string;
  short: string;
  description: string;
  support: string[];
  solutions: { label: string; href: string }[];
  image: string;
  imageAlt: string;
  /** The one card set in coral, as the reference layout does. */
  featured?: boolean;
}[] = [
  {
    id: "electronics",
    name: "Electronics / IT",
    short: "Devices",
    description:
      "Device repair, refurbishment, testing and quality inspection programs, and the engineering and IT professionals behind them.",
    support: [
      "Repair and refurbishment line operations",
      "Testing and quality inspection",
      "Engineering and IT recruiting",
    ],
    solutions: [
      { label: "Managed Operations", href: "/services/operations" },
      { label: "Direct Placement", href: "/services/direct-hire" },
    ],
    image: "/images/IMG_E8933.JPG",
    imageAlt: "A mobile device seated in test equipment on an ITS line",
    featured: true,
  },
  {
    id: "logistics",
    name: "Logistics / Supply Chain",
    short: "Warehouse",
    description:
      "Warehouse and logistics staffing with workforce management, plus supply chain and analyst recruiting.",
    support: [
      "Forklift operators and warehouse associates",
      "Shipping, receiving, inventory and material handling staff",
      "Supply chain and analyst recruiting",
    ],
    solutions: [
      { label: "Staffing & Workforce Management", href: "/services/workforce-solutions" },
      { label: "Direct Placement", href: "/services/direct-hire" },
    ],
    image: "/images/who-warehouse.jpeg",
    imageAlt: "Staged inventory and material handling equipment in a warehouse",
  },
  {
    id: "manufacturing",
    name: "Manufacturing / Refurbishment",
    short: "Production",
    description:
      "Manufacturing and production workers, line planning support, and engineering-led process and quality management.",
    support: [
      "Manufacturing and production workforce",
      "Process and production-line planning support",
      "Process, quality and KPI management",
    ],
    solutions: [
      { label: "Managed Operations", href: "/services/operations" },
      { label: "Staffing & Workforce Management", href: "/services/workforce-solutions" },
      { label: "U.S. Market Entry", href: "/services/global-business-support" },
    ],
    image: "/images/its-hhp.png",
    imageAlt: "Devices moving through an ITS refurbishment line",
  },
  {
    id: "semiconductor",
    name: "Semiconductor / Advanced Manufacturing",
    short: "Semiconductor",
    description:
      "Workforce for semiconductor and advanced manufacturing sites, from equipment and production roles to the technical staff around them.",
    support: [
      "Equipment and production operators",
      "Technical and engineering staffing",
      "Shift coverage and onsite coordination",
    ],
    solutions: [
      { label: "Staffing & Workforce Management", href: "/services/workforce-solutions" },
      { label: "Direct Placement", href: "/services/direct-hire" },
    ],
    image: "/images/its-2025.png",
    imageAlt: "An ITS technician at a production workstation",
  },
  {
    id: "automation",
    name: "Automation / Engineering",
    short: "Equipment",
    description:
      "Customized equipment applied in the mobile-device refurbishment process, AMR robots operating in that facility, and the engineering talent behind both.",
    support: [
      "Refurbishment-process equipment for inspection, testing and grading",
      "AMR robots in refurbishment facility operations",
      "Engineering and field service recruiting",
    ],
    solutions: [
      { label: "Direct Placement", href: "/services/direct-hire" },
      { label: "Automation Solutions", href: "/services/automation-solutions" },
    ],
    image: "/images/automation/equipment/grader.jpg",
    imageAlt: "An ITS-built grading machine on the refurbishment line",
  },
];

/** Capability chips for the scrolling row, alternating with photographs. */
export const capabilityMarquee: ({ label: string } | { image: string; alt: string })[] = [
  { label: "Line operations" },
  { image: "/images/its-refurbish.png", alt: "An ITS refurbishment work station" },
  { label: "Quality inspection" },
  { image: "/images/who-warehouse.jpeg", alt: "Warehouse racking and staged pallets" },
  { label: "Warehouse & material handling" },
  { image: "/images/automation/amr-facility.jpg", alt: "An AMR robot moving materials" },
  { label: "Engineering recruiting" },
  { image: "/images/its-qa.png", alt: "Quality assurance checks on an ITS line" },
  { label: "Bilingual supervision" },
  { image: "/images/IMG_E8916.JPG", alt: "ITS-built equipment units on the floor" },
  { label: "Equipment & automation" },
];

export const industriesBand = {
  eyebrow: "The Same Model Everywhere",
  title: "What Does Not Change From Floor to Floor.",
  // Qualitative on purpose: no operating figures are published until the
  // owner approves them. TODO(owner): approve figures to use here instead.
  items: [
    { key: "models", title: "Three engagement models", label: "Direct Placement, Staffing & Workforce Management, Managed Operations" },
    { key: "scope", title: "One owner per scope", label: "Whatever we carry, we carry end to end" },
    { key: "texas", title: "Texas base", label: "Headquartered in Plano, operating locally" },
    { key: "bilingual", title: "Korean–English bilingual", label: "Across management and the floor" },
  ],
};

export const industriesClosing = {
  title: "Not sure which one you are?",
  copy: "Most operations sit across two of these. Tell us what the floor does and we will tell you which model fits.",
  label: "Talk to Our Team",
};
