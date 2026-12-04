/**
 * Industries page content.
 *
 * Four sections, kept deliberately apart:
 *   01 — the operation ITS runs itself, as the technical proof point
 *   02 — the business environments ITS supplies and supports workforce in
 *   03 — the professional functions ITS recruits for
 *   04 — which engagement model carries which responsibility
 *
 * Scope rules from the owner brief: a supported environment or role does not
 * mean ITS runs that client's operation. ITS supplies workforce, recruiting
 * and — where contracted — managed operations. Nothing here states a
 * placement record, a headcount or a client result.
 * TODO(owner): review every description before publishing.
 */

export const industriesHero = {
  /** The chip names the page; the line beside it names the four areas below. */
  badge: { chip: "Industries", text: "Technology · Manufacturing · Logistics · Corporate" },
  /** The headline is split so one word can carry the drawn underline. */
  headline: { lead: "Where People, Process, and", accent: "Technology", trail: "Meet." },
  copy: [
    "ITS supports technology, industrial, logistics, and corporate business environments",
    "through specialized recruiting, workforce management, and hands-on operational expertise.",
  ],
  cta: { label: "Talk to Our Team", href: "/contact" },
  /** Real ITS photographs only — the floor, the line and the equipment ITS runs. */
  photos: [
    { src: "/images/who-warehouse.jpeg", alt: "Staged inventory on an operations floor ITS supports" },
    { src: "/images/who-team.jpeg", alt: "Packing stations on a site ITS staffs" },
    { src: "/images/its-hhp.png", alt: "The ITS mobile-device refurbishment line" },
    { src: "/images/automation/equipment/grader.jpg", alt: "Grading equipment used on the ITS line" },
    { src: "/images/IMG_E8933.JPG", alt: "Device testing equipment on the ITS line" },
  ],
};

/**
 * 01 — the operation ITS runs itself.
 *
 * The capability labels are names, not claims about other sectors: the
 * detail (the twelve steps, the equipment, the measures) stays on the case
 * study, and nothing here implies ITS operates every environment below.
 */
export const operationalExpertise = {
  eyebrow: "Operational & Technical Expertise",
  title: "Operational Expertise, Backed by Technical Know-How.",
  copy: "ITS combines specialized workforce support with practical experience operating mobile-device refurbishment processes. Our capabilities include defined workflows, technical testing, repair, quality oversight, and applicable equipment and automation support.",
  capabilities: [
    "Mobile-device refurbishment operations",
    "RF and functional testing",
    "Repair and quality verification",
    "Workforce and onsite coordination",
    "Materials and process support",
    "Equipment integration and refurbishment process automation",
  ],
  ctas: [
    { label: "Explore Managed Operations", href: "/services/operations" },
    { label: "View Refurbishment Case Study", href: "/case-studies/mobile-refurbishment" },
  ],
  image: "/images/IMG_E8915.JPG",
  imageAlt: "Refurbishment machines built by ITS on the Texas line",
};

/**
 * 01 — the four industry areas, matching the taxonomy on /about.
 *
 * Business environments ITS supplies and supports workforce in. The example
 * roles are illustrative; a supported environment does not mean ITS runs
 * that client's operation. U.S. Market Entry is a service, not an industry,
 * so it is not a fifth tile.
 */
export const environments = {
  eyebrow: "Our Industry Areas",
  title: "Industries & Work Environments We Support",
  copy: "From electronics production and industrial facilities to distribution operations and corporate teams, ITS connects clients with the people and operational support each environment requires.",
  items: [
    {
      key: "technology",
      title: "Technology & Electronics",
      description:
        "Mobile-device refurbishment and testing environments, electronics operations, quality verification, and related technical workforce support.",
      examples:
        "Device repair and testing technicians · QA inspectors · Software and network testing · Technical support",
    },
    {
      key: "manufacturing",
      title: "Manufacturing & Industrial",
      description:
        "Production, industrial equipment, semiconductor-related business environments, and the engineering, field service, and operational roles that support them.",
      examples:
        "Production associates · Field service engineers · Quality technicians · Operational and supply chain professionals",
    },
    {
      key: "logistics",
      title: "Logistics & Supply Chain",
      description:
        "Warehousing, distribution, packaging, inventory coordination, and fulfillment support across operational teams.",
      examples:
        "Forklift operators · Warehouse associates · Inventory control · Shipping and receiving · Packaging and kitting teams",
    },
    {
      key: "corporate",
      title: "Corporate & Business Services",
      description:
        "Professional staffing and direct-hire recruiting for business functions supporting U.S. organizations.",
      examples:
        "HR · Finance and accounting · Business and data analytics · Executive assistance · Supply chain · Management",
    },
  ],
  note: "Illustrative roles and environments; specific services and availability depend on client requirements.",
};

/** 02 — the published cases, read from the case-study index so they cannot drift. */
export const caseFeature = {
  eyebrow: "Our Work in Practice",
  title: "Our Work in Practice",
  copy: "Explore examples of ITS operational expertise and workforce support across client environments.",
  cta: { label: "View All Case Studies", href: "/case-studies" },
};

/** 04 — which model carries what. The service pages hold the detail. */
export const engagementModels = {
  eyebrow: "How ITS Supports Clients",
  title: "The Right Support for the Work at Hand.",
  copy: "Three distinct ways to work together, separated by who employs the workforce and who carries the operational result.",
  items: [
    {
      key: "direct",
      title: "Direct Placement",
      description: "ITS finds and evaluates candidates; the client hires and manages them.",
      cta: { label: "Explore Direct Placement", href: "/services/direct-hire" },
    },
    {
      key: "staffing",
      title: "Staffing & Workforce Management",
      description:
        "ITS employs and administers the workforce; the client directs daily work and operational results.",
      cta: { label: "Explore Workforce Solutions", href: "/services/workforce-solutions" },
    },
    {
      key: "managed",
      title: "Managed Operations",
      description:
        "ITS manages the agreed workforce and operational execution, including defined process, quality and performance responsibilities.",
      cta: { label: "Explore Managed Operations", href: "/services/operations" },
    },
  ],
};

/**
 * Section 02: the roles ITS recruits for — a summary only.
 *
 * The detailed version of this list lives on /services/direct-hire
 * (`specializations` in src/content/directHire.ts), which stays the single
 * source of truth. This section links there instead of repeating it, so the
 * two pages cannot drift apart.
 */
export const recruitingExpertise = {
  eyebrow: "Specialized Talent Across Functions",
  title: "Specialized Talent Across Business and Technical Functions.",
  copy: "ITS supports direct placement and workforce programs across specialized professional and operational roles.",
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

export const industriesClosing = {
  title: "Let's Discuss What Your Business Needs.",
  copy: "Tell us about your industry, workforce requirements, or operational challenges. We'll help identify the right level of support.",
  label: "Get in Touch",
};
