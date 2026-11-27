/**
 * About page wording. Edit text here; the layout lives in
 * `src/components/about`.
 *
 * Content rules for this page:
 * - No figure, client name, date or milestone that ITS has not confirmed.
 * - Items marked TODO(owner) still need the owner's sign-off before launch.
 */

export const aboutHero = {
  label: "Integrated Workforce & Operations",
  headline: ["From One Hire to a", "Fully Managed Operation."],
  copy: "From talent acquisition and workforce management to onsite operations and technical execution, ITS helps businesses build and manage the teams and processes that keep operations moving.",
  primary: { label: "Explore Our Solutions", href: "/services" },
  secondary: { label: "Get in Touch", href: "/contact" },
  // Real ITS photo. Do not replace with a generated building or facility image.
  image: "/images/its-hhp.png",
  imageAlt: "Technicians working at stations on an ITS-run operations floor",
};

export type StrengthKey =
  | "direct-hire"
  | "workforce"
  | "engineering"
  | "managed-operations"
  | "automation"
  | "market-entry";

export const coreStrengths: {
  title: string;
  copy: string;
  video: string;
  left: { key: StrengthKey; title: string; description: string }[];
  right: { key: StrengthKey; title: string; description: string }[];
} = {
  title: "Our Core Strengths",
  copy: "A unique combination of people, technology, and operational expertise that delivers real business impact.",
  video: "/videos/about-its.mp4",
  left: [
    {
      key: "engineering",
      title: "Engineering-Led Expertise",
      description: "Technical knowledge and process design built into daily operations.",
    },
    {
      key: "workforce",
      title: "Workforce Management",
      description: "Experience coordinating people, supervisors, and workforce requirements.",
    },
    {
      key: "managed-operations",
      title: "Quality & Process Control",
      description: "Structured workflows, consistent standards, and operational oversight.",
    },
  ],
  right: [
    {
      key: "direct-hire",
      title: "Integrated Execution",
      description: "Connecting workforce, technology, and operational processes.",
    },
    {
      key: "automation",
      title: "Performance-Driven Management",
      description: "Using measured results to identify opportunities for improvement.",
    },
    {
      key: "market-entry",
      title: "U.S. Operational Experience",
      description: "Practical knowledge of workforce and business operations in the U.S.",
    },
  ],
};

// The founding year is verified; operating metrics such as headcount, volumes,
// facility counts or quality rates stay off the site until the owner approves
// their exact values and labels.
// TODO(owner): add approved operating metrics only after confirmation.
export const aboutProof = [
  { key: "since", value: 2015, prefix: "Since ", label: "Supporting U.S. Operations" },
  { key: "engineering", title: "Engineering-Led", label: "Managed Operations" },
  { key: "workforce", title: "Workforce", label: "Management at Scale" },
  { key: "enterprise", title: "Enterprise", label: "Operations Experience" },
] as const;

export type Milestone = {
  /** A year from ITS's published history, or "Today". */
  year: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  /** Marks the current stage with the solid navy dot. */
  current?: boolean;
};

export const journey = {
  title: "Our Journey",
  copy: "From our founding in 2015 to an integrated workforce and operations partner for businesses in the U.S.",
};

// Every dated milestone below comes from the company history published on
// intacsolution.com/about-us. Volume figures and carrier names from that page
// are left out until the owner confirms them. "Today" describes the current
// offering and is deliberately not given a year.
export const journeyTop: Milestone[] = [
  {
    year: "2015",
    title: "ITS Founded",
    description: "Company established with headquarters in Dallas, Texas.",
  },
  {
    year: "2016",
    title: "Engineering & Technical Execution",
    description:
      "Partnered with MQL on network performance testing, test strategies, and automated test scripts for R&D.",
  },
  {
    year: "2018",
    title: "Quality & Inspection Capabilities",
    description:
      "Market research for the AI wireless speaker industry, and designation as a certified commercial quality control and product inspection organization.",
  },
  {
    year: "2019",
    title: "Enterprise Relationships & Workforce",
    description:
      "Partnered with Samsung SDS, providing sourcing logistics, software engineering, and asset coordinator workforce.",
    // TODO(owner): existing ITS facility media, used until a photo from this
    // period is supplied. The caption describes the photo, not the milestone.
    image: "/images/its-qa.png",
    imageAlt: "Technician loading devices into a test fixture at an ITS station",
  },
];

export const journeyBottom: Milestone[] = [
  {
    year: "2022",
    title: "Production Operations at Scale",
    description:
      "Began operating a mobile refurbishing production center serving major U.S. carriers.",
    image: "/images/its-2022.png",
    imageAlt: "Open production floor at an ITS-run operations center",
  },
  {
    year: "2023",
    title: "Expanded Operational Capabilities",
    description:
      "Began operating a packaging production center with Samsung, running commercial packaging lines for phones, tablets, and accessories.",
    // TODO(owner): existing ITS facility media, used until a photo of the
    // packaging center is supplied. The caption describes the photo only.
    image: "/images/its-hhp.png",
    imageAlt: "Assembly and verification stations across an ITS production floor",
  },
  {
    year: "Today",
    title: "Integrated Workforce & Operations",
    description:
      "Talent acquisition, staffing, managed operations, automation and management systems, and U.S. market entry from one partner.",
    image: "/images/its-2025.png",
    imageAlt: "ITS-built process equipment",
    current: true,
  },
];

// The four areas ITS supports, matching /industries section 01 one for one:
// same labels, same order. ITS supplies workforce, recruiting and operational
// support to businesses in these environments; it does not run them.
export const aboutIndustries = {
  title: "Industries We Support",
  copy: "Workforce, recruiting and operational support across the environments our clients work in.",
  link: { label: "View Industries", href: "/industries" },
  items: [
    {
      key: "technology",
      label: "Technology & Electronics",
      description:
        "Electronics, mobile devices, IT, testing, and refurbishment operations.",
      image: "/images/IMG_E8933.JPG",
      alt: "Mobile device seated in a test fixture",
    },
    {
      key: "manufacturing",
      label: "Manufacturing & Industrial",
      description:
        "Manufacturing, industrial equipment, semiconductor companies, and production environments.",
      image: "/images/its-hhp.png",
      alt: "Assembly and verification stations on an ITS production floor",
    },
    {
      key: "logistics",
      label: "Logistics & Supply Chain",
      description:
        "Warehousing, distribution, inventory, and supply chain operations.",
      image: "/images/who-warehouse.jpeg",
      alt: "Warehouse floor with staged pallets",
    },
    {
      key: "corporate",
      label: "Corporate & Business Services",
      description:
        "Corporate operations, business administration, professional services, and management functions.",
      // TODO(owner): placeholder. No corporate or office photograph exists in
      // the media library yet; supply one and replace this.
      image: "/images/who-team.jpeg",
      alt: "Work stations on an ITS operations floor",
    },
  ],
} as const;

export const aboutCta = {
  // Positioning line already used in the footer; not a new claim.
  badge: "One partner, end to end",
  title: "Let's Build What's Next Together.",
  copy: "From talent and operations to automation and U.S. expansion, ITS is ready to support your next stage of growth.",
  primary: { label: "Explore Our Solutions", href: "/services" },
  secondary: { label: "Get in Touch", href: "/contact" },
};
