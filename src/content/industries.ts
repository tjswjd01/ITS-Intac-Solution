/**
 * Industries page content.
 *
 * Two sections, kept deliberately apart:
 *   01 — the client environments ITS works in (this file's `industries`)
 *   02 — the roles ITS recruits for (`recruitingExpertise`)
 *
 * Scope rules from the owner brief: ITS supplies workforce, recruiting and
 * operational support to businesses in these environments. It does not operate
 * semiconductor fabs and does not independently deliver every specialist
 * service in these sectors. Automation stays a service under Solutions, not an
 * industry. TODO(owner): review every description before publishing.
 */

export type IndustryKey =
  | "technology"
  | "manufacturing"
  | "logistics"
  | "corporate";

export const industriesHero = {
  eyebrow: "Industries",
  headline: ["One Operating Model,", "Four Kinds of Work."],
  copy: "ITS works where people, process and technology meet. The engagement model is the same in every one of them; what changes is the work on the floor.",
  cta: { label: "Talk to Our Team", href: "/contact" },
  image: "/images/who-warehouse.jpeg",
  imageAlt: "An ITS operations floor with staged inventory and work stations",
  callout: { value: "4", label: "areas we support" },
};

/** Section 01: where the work happens. Labels and order match /about. */
export const industries: {
  id: IndustryKey;
  name: string;
  short: string;
  description: string;
  support: string[];
  solutions: { label: string; href: string }[];
  image: string;
  imageAlt: string;
  /** The one card set in the accent, as the reference layout does. */
  featured?: boolean;
}[] = [
  {
    id: "technology",
    name: "Technology & Electronics",
    short: "Devices",
    description:
      "Device lifecycle operations, software and network testing, quality inspection, refurbishment, and the workforce behind them.",
    support: [
      "Device lifecycle and refurbishment line operations",
      "Software, network testing and quality inspection",
      "Engineering and IT recruiting",
    ],
    solutions: [
      { label: "Managed Operations", href: "/services/operations" },
      { label: "Automation Solutions", href: "/services/automation-solutions" },
    ],
    image: "/images/IMG_E8933.JPG",
    imageAlt: "A mobile device seated in test equipment on an ITS line",
    featured: true,
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Industrial",
    short: "Production",
    description:
      "Production environments, industrial equipment organizations and semiconductor businesses, supported through workforce, field service, operations and supply chain roles.",
    support: [
      "Production and manufacturing workforce",
      "Semiconductor and advanced manufacturing staffing",
      "Field service, operations and supply chain roles",
    ],
    solutions: [
      { label: "Managed Operations", href: "/services/operations" },
      { label: "Staffing & Workforce Management", href: "/services/workforce-solutions" },
    ],
    image: "/images/its-hhp.png",
    imageAlt: "Assembly and verification stations across an ITS production floor",
  },
  {
    id: "logistics",
    name: "Logistics & Supply Chain",
    short: "Warehouse",
    description:
      "Warehousing, distribution, inventory coordination, purchasing and logistics workforce support.",
    support: [
      "Warehouse, shipping and receiving associates",
      "Inventory coordination and material handling",
      "Purchasing and supply chain recruiting",
    ],
    solutions: [
      { label: "Staffing & Workforce Management", href: "/services/workforce-solutions" },
      { label: "Direct Placement", href: "/services/direct-hire" },
    ],
    image: "/images/who-warehouse.jpeg",
    imageAlt: "Staged inventory and material handling equipment in a warehouse",
  },
  {
    id: "corporate",
    name: "Corporate & Business Services",
    short: "Corporate",
    description:
      "Corporate business operations, administration, finance, HR, analytics and management support across client organizations.",
    support: [
      "Business administration and corporate operations",
      "Finance, HR and analytics roles",
      "Management and leadership recruiting",
    ],
    solutions: [
      { label: "Direct Placement", href: "/services/direct-hire" },
      { label: "Staffing & Workforce Management", href: "/services/workforce-solutions" },
    ],
    // TODO(owner): placeholder. No corporate or office photograph exists in the
    // media library yet; supply one and replace this.
    image: "/images/who-team.jpeg",
    imageAlt: "Work stations on an ITS operations floor",
  },
];

/**
 * Section 02: the roles ITS recruits for — a summary only.
 *
 * The detailed version of this list lives on /services/direct-hire
 * (`specializations` in src/content/directHire.ts), which stays the single
 * source of truth. This section links there instead of repeating it, so the
 * two pages cannot drift apart.
 */
export const recruitingExpertise = {
  eyebrow: "Roles we recruit",
  title: "Specialized Recruiting & Talent Expertise",
  copy: "Professional recruiting across technical, operational, corporate and leadership functions. Where section 01 describes the floors we work on, these are the positions we fill on them.",
  items: [
    {
      key: "engineering",
      label: "Engineering & Technology",
      examples: "Software QA, network testing, field service engineering and related technical roles.",
    },
    {
      key: "analytics",
      label: "Business & Data Analytics",
      examples: "Business analyst, data analyst, reporting and project-related positions.",
    },
    {
      key: "finance",
      label: "Finance & Accounting",
      examples: "Financial analyst, FP&A, finance manager and accounting roles.",
    },
    {
      key: "hr",
      label: "HR & Administration",
      examples: "HR coordinator, generalist and manager, executive assistant and administration.",
    },
    {
      key: "supply-chain",
      label: "Supply Chain & Operations",
      examples: "Buyer, supply chain analyst, sales and operations coordinator and operational roles.",
    },
    {
      key: "executive",
      // Describes the search service offered. No placement record is claimed.
      label: "Executive & Leadership Search",
      examples: "Targeted search for management, leadership and senior professional roles.",
    },
  ],
  ctas: [
    { label: "Explore Direct Placement", href: "/services/direct-hire" },
    { label: "Explore Staffing & Workforce Management", href: "/services/workforce-solutions" },
  ],
};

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
