/**
 * All Home page copy lives here so wording can change without touching layout.
 *
 * Items marked TODO(owner) are placeholders for layout only and still need the
 * owner's sign-off before the site goes live.
 */

import type { CoreServiceKey } from "@/content/services";

export const hero = {
  eyebrow: "Total Workforce & Operations Management",
  headline: ["From One Hire to a", "Fully Managed"],
  headlineAccent: "Operation.",
  copy: "You decide how much to hand over. ITS recruits, employs, supervises and runs the operation \u2014 as far as your business needs, in the United States.",
  primary: { label: "Explore Our Solutions", href: "/services" },
  secondary: { label: "About ITS", href: "/about" },
};

export const whoWeAre = {
  statementStart: "The Right People.",
  highlight: "The Right Management.",
  statementEnd: "Better Operations.",
  body:
    "ITS brings together recruiting expertise, workforce management, and operational capabilities to support businesses at every stage, from identifying qualified talent to managing workforce and operational performance.",
  metrics: [
    {
      value: 10,
      suffix: "+",
      title: "Years of Experience",
      description: "Supporting workforce and operational needs across the U.S.",
    },
    {
      value: 500,
      suffix: "+",
      title: "Employees",
      description: "A growing workforce supporting day-to-day business operations.",
    },
    {
      value: 5,
      suffix: "",
      title: "Integrated Solutions",
      description: "Connected services spanning people, operations, and technology.",
    },
    {
      value: 4,
      suffix: "",
      title: "Industry Environments",
      description: "Serving diverse industries with distinct operational needs.",
    },
  ],
  note: "Development placeholders — confirm these figures with ITS before publication.",
} as const;

export type SolutionKey = CoreServiceKey;

export const solutionsIntro = {
  eyebrow: "Our Solutions",
  title: "Five Integrated Services. One Operations Partner.",
  copy: "ITS connects workforce management, recruiting, operational execution, U.S. business expansion, and technology solutions.",
  link: { label: "View All Solutions", href: "/services" },
};

// Staffing covers warehouse and forklift roles. Automation covers repair and
// refurbishment process equipment, not general warehouse automation.
// Photos below use existing ITS media and follow confirmed solution scope.
export const solutions: {
  key: SolutionKey;
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
}[] = [
  {
    key: "managed-operations",
    title: "Managed Operations",
    description:
      "End-to-end workforce, process, repair, quality, and daily operational management.",
    href: "/services/operations",
    image: "/images/its-hhp.png",
    alt: "Technicians at repair stations on an ITS-run line",
  },
  {
    key: "staffing",
    title: "Staffing & Workforce Management",
    description:
      "Flexible talent, employment administration, and on-site workforce coordination.",
    href: "/services/workforce-solutions",
    image: "/images/who-warehouse.jpeg",
    alt: "Warehouse floor with pallets staged for handling",
  },
  {
    key: "direct-hire",
    title: "Direct Placement",
    description:
      "Targeted executive, professional, technical, and bilingual recruiting for long-term roles.",
    href: "/services/direct-hire",
    image: "/images/who-team.jpeg",
    alt: "Team members at work on an ITS operations floor",
  },
  {
    key: "market-entry",
    title: "U.S. Market Entry",
    description:
      "Workforce planning, recruiting, facility and production-line support, and operational setup for companies expanding in the U.S.",
    href: "/services/global-business-support",
    image: "/images/its-2022.png",
    alt: "Open production floor prepared for a new operation",
  },
  {
    key: "automation",
    title: "Automation Solutions",
    description:
      "Repair-process equipment, device testing, and technical workflow improvement.",
    href: "/services/automation-solutions",
    image: "/images/its-2025.png",
    alt: "ITS-built refurbishment process equipment",
  },
];

// TODO(owner): wording to be finalized by the owner. No figures are shown
// until the exact numbers and labels are approved.
/** One-sentence section closers, from the proposal deck. TODO(owner): edit. */
export const statements = {
  solutions: {
    text: "From core hires to flexible staffing and integrated site operations,",
    highlight: "one partner for every workforce need.",
  },
};

export const proof = {
  items: [
    { key: "workforce", title: "Workforce Management", label: "Recruiting, workforce coordination, and onsite team support." },
    { key: "repair", title: "Engineering-Led Operations", label: "Technical execution, quality management, and operational improvement." },
    { key: "enterprise", title: "End-to-End Execution", label: "Connected workforce, operations, and technology solutions." },
  ],
} as const;

export const serviceGallery = {
  title: "Our Capabilities in Action",
  copy: "Connected workforce, operational, and technical capabilities supporting businesses across different environments.",
  items: [
    {
      title: "Managed Operations",
      href: "/services/operations",
      image: "/images/its-hhp.png",
      alt: "Operations floor with technicians working at repair stations",
    },
    {
      title: "Staffing & Workforce Management",
      href: "/services/workforce-solutions",
      image: "/images/who-warehouse.jpeg",
      alt: "Warehouse environment supported by workforce services",
    },
    {
      title: "Direct Placement",
      href: "/services/direct-hire",
      image: "/images/who-team.jpeg",
      alt: "ITS team collaborating in an operations environment",
    },
    {
      title: "U.S. Market Entry",
      href: "/services/global-business-support",
      image: "/images/its-2022.png",
      alt: "Production floor prepared for U.S. operations",
    },
    {
      title: "Automation",
      href: "/services/automation-solutions",
      image: "/images/automation/amr-facility.jpg",
      alt: "Mobile robot moving through an ITS operations facility",
    },
  ],
} as const;

export const whyIts = {
  title: "Why ITS",
  image: "/images/its-hhp.png",
  imageAlt: "Technicians working at repair stations in an ITS operations facility",
  imageHeading: "One Partner. End-to-End Execution.",
  cta: { label: "Explore Our Solutions", href: "/services" },
  points: [
    {
      key: "engineering",
      title: "Engineering-Led Expertise",
      description: "Technical knowledge supporting day-to-day operations.",
    },
    {
      key: "workforce",
      title: "Workforce Management",
      description: "Coordinated staffing, supervision, and onsite support.",
    },
    {
      key: "quality",
      title: "Quality & Process Control",
      description: "Structured quality and workflow practices.",
    },
    {
      key: "integrated",
      title: "Integrated Execution",
      description: "Connected people, processes, and technology.",
    },
  ],
} as const;

// The four categories and anchors match the /industries page.
// TODO(owner): tile photos are placeholders from existing ITS media.
export const industries = {
  eyebrow: "Industries",
  title: "Industry Expertise for Real-World Impact",
  copy: "Tailored workforce and operational solutions for key U.S. industries.",
  items: [
    {
      key: "electronics",
      label: "Mobile & Consumer Devices",
      href: "/industries#electronics",
      image: "/images/IMG_E8933.JPG",
      alt: "Mobile device seated in a test fixture",
    },
    {
      key: "manufacturing",
      label: "Manufacturing & Industrial",
      href: "/industries#manufacturing",
      image: "/images/its-hhp.png",
      alt: "Production and repair line with technicians",
    },
    {
      key: "logistics",
      label: "Logistics & Distribution",
      href: "/industries#logistics",
      image: "/images/who-warehouse.jpeg",
      alt: "Warehouse floor with staged pallets",
    },
    {
      key: "automation",
      label: "Technology & Electronics",
      href: "/industries#automation",
      image: "/images/IMG_E8916.JPG",
      alt: "ITS-built process equipment units",
    },
  ],
} as const;

export const nemo = {
  eyebrow: "NEMO",
  title: "Operational Intelligence for Greater Performance",
  copy: "NEMO is the internal platform ITS uses to connect people, processes, and operations across the sites we run.",
  points: [
    "Operations Visibility",
    "Workforce Management",
    "Quality & Productivity",
    "Reporting",
  ],
  note: "NEMO is used inside ITS-run operations. It is not sold as a separate product.",
  link: { label: "Why ITS", href: "/about" },
  sampleLabel: "Illustrative sample dashboard",
};

export const insightsPreview = {
  eyebrow: "Insights",
  title: "Insights for Smarter Operations",
  copy: "Market trends, hiring strategies, and operational insights from ITS.",
  link: { label: "Read Insights", href: "/insights" },
};

export const caseStudies = {
  eyebrow: "04 Case Studies",
  title: "Operational Results Across the Floor",
  copy: "A closer look at how ITS supports workforce management, operations, and talent execution across real client environments.",
  items: [
    {
      tags: ["Managed Operations", "Refurbishment"],
      title: "Samsung Refurbishment Operation",
      href: "/case-studies/mobile-refurbishment",
      summary: "Workforce supervision, device-processing support, and floor coordination for a refurbishment operation.",
      description: "ITS supports day-to-day workforce coordination, floor execution, and operational visibility for refurbishment environments with production-sensitive workflows.",
      image: "/images/its-hhp.png",
      alt: "Technicians at repair stations on an ITS-run operations floor",
      metrics: ["730K cumulative repairs", "0.0003% incoming defect rate", "99.997% good-unit rate", "36+ months meeting quality KPI"],
      note: "Figures from the Samsung refurbishment operation proposal.",
    },
    {
      tags: ["Workforce Management", "Logistics / Warehouse"],
      title: "Pantos Warehouse Operation",
      href: "/case-studies/warehouse-operations",
      summary: "Warehouse staffing, shift coordination, and operational support across logistics functions.",
      description: "ITS helps support warehouse operations with workforce deployment, onsite coordination, and operational responsiveness across daily logistics activity.",
      image: "/images/who-warehouse.jpeg",
      alt: "Warehouse floor with pallets staged for outbound handling",
      metrics: ["Shift coverage support", "Onsite workforce coordination", "Attendance and floor visibility", "Logistics support execution"],
    },
    {
      tags: ["Direct Placement", "Bilingual Recruiting"],
      title: "Direct Placement Performance",
      href: "/case-studies",
      summary: "Specialized recruiting support for professional, technical, and Korean-English bilingual roles.",
      description: "ITS supports direct hire recruiting for technical, professional, and bilingual talent needs, helping clients secure long-term team members for business-critical roles.",
      image: "/images/who-team.jpeg",
      alt: "ITS operations team collaborating on workforce planning",
      metrics: ["Critical-role sourcing", "Bilingual talent pipeline", "Interview-to-offer coordination", "Long-term hiring support"],
    },
    {
      tags: ["Staffing & Workforce Management", "Site Support"],
      title: "Integrated Workforce & Site Support",
      href: "/case-studies/nemo-workforce-system",
      summary: "Onsite workforce coordination and operational support for launch, ramp-up, and daily execution.",
      description: "ITS provides workforce coordination and site-level operational support to help clients stabilize execution, manage daily floor activity, and scale with confidence.",
      image: "/images/its-2022.png",
      alt: "Team members working on an active production floor",
      metrics: ["Approx. 500-person managed workforce scale", "Onsite coordination", "Bilingual communication", "NEMO-supported operational reporting"],
      note: "Workforce scale stated in the integrated operations proposal.",
    },
  ],
};

// Hidden until real, approved content exists. Add items to show the sections.
export const testimonials: { quote: string; attribution: string }[] = [];
export const closing = {
  title: "Let’s Build Your Next Phase Together",
  copy: "Discuss your talent, operations, or U.S. expansion needs with our team.",
  // The contact page lists phone and email. Its form does not send yet.
  cta: { label: "Get in Touch", href: "/contact" },
};
