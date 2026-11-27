/**
 * Staffing & Workforce Management — the page below the hero.
 *
 * Copy is the owner's revision document (Nov 2026), used as the baseline.
 * Two rules run through it: ITS manages employment and the workforce, the
 * client directs the work; and nothing states headcount, placements,
 * certifications or results, because none of that has a record behind it yet.
 */

/** 01 — the employment lifecycle ITS carries. */
export const lifecycle = {
  eyebrow: "What We Manage",
  title: "Workforce Support From First Contact to Ongoing Reporting.",
  copy: "ITS supports the full employment lifecycle for assigned personnel — from candidate sourcing and onboarding to payroll, benefits, workforce administration, employee support, and client reporting.",
  steps: [
    {
      key: "recruiting",
      title: "Recruiting & Screening",
      description: "Source, evaluate, and present qualified candidates for client review.",
    },
    {
      key: "onboarding",
      title: "Offer & Onboarding",
      description:
        "Coordinate offers, required employment documents, onboarding, and start readiness.",
    },
    {
      key: "administration",
      title: "Employment Administration",
      description:
        "Maintain employee records and provide ongoing HR administration throughout the assignment.",
    },
    {
      key: "payroll",
      title: "Payroll & Benefits",
      description:
        "Administer payroll, applicable employee benefits, and PTO according to program terms.",
    },
    {
      key: "support",
      title: "Workforce Support",
      description:
        "Follow up on attendance, staffing gaps, employee concerns, and replacement needs.",
    },
    {
      key: "reporting",
      title: "Client Reporting",
      description:
        "Provide agreed updates on workforce status, headcount, hours, and employee changes.",
    },
  ],
};

/** 02 — the division of responsibility. The rows come from the shared scope table. */
export const responsibility = {
  eyebrow: "Who Manages What",
  title: "We Manage the Workforce. You Direct the Work.",
  copy: "ITS manages the employment and workforce administration behind your team. Your organization retains responsibility for daily work instructions, operational processes, and business performance.",
  footnote: {
    text: "Need ITS to manage the process and operational KPIs too?",
    label: "Explore Managed Operations",
    href: "/services/operations",
  },
};

/**
 * 03 — the breadth of the workforce.
 *
 * Representative roles and service capabilities. Not a claim of current
 * headcount, immediately available candidates, or verified placements in
 * every role.
 */
export const roles = {
  // Photographs are ITS's own. Corporate & Business Professionals has no
  // office photograph yet, so that card shows its icon on a plain surface
  // rather than a stock office borrowed from somewhere else.
  // TODO(owner): supply an office photograph for the corporate card.
  eyebrow: "Workforce Capabilities",
  title: "Technical, Operational, and Corporate Talent.",
  copy: "ITS recruits, employs, and supports personnel across technical operations, business offices, and industrial environments — tailoring the workforce program to each client's requirements.",
  groups: [
    {
      key: "refurbishment",
      image: "/images/IMG_8971.JPG",
      imageAlt: "A technician working on a device at a repair bench on the ITS floor",
      letter: "A",
      title: "Mobile Refurbishment & Technical Operations",
      description:
        "People supporting device processing, diagnostics, repair, and refurbishment workflows.",
      examples: [
        "Device Repair Technicians",
        "Refurbishment Operators",
        "RF / Functional Test Technicians",
        "Materials & Inventory Coordinators",
      ],
    },
    {
      key: "quality",
      image: "/images/its-automation.jpeg",
      imageAlt: "Test stations running functional checks on the ITS line",
      letter: "B",
      title: "Quality Assurance & Testing",
      description:
        "Technical and inspection staff supporting device, product, network, and software testing.",
      examples: [
        "Quality Inspectors",
        "QA Technicians",
        "Software QA Engineers",
        "Network Testers",
        "Device Test Engineers",
      ],
    },
    {
      key: "corporate",
      image: null,
      imageAlt: "",
      letter: "C",
      title: "Corporate & Business Professionals",
      description:
        "Employees supporting professional business functions in enterprise and corporate offices.",
      examples: [
        "Executive Assistants",
        "Business Analysts",
        "Supply Chain Analysts",
        "Financial Analysts",
        "HR Coordinators",
        "Administrative Specialists",
      ],
    },
    {
      key: "engineering",
      image: "/images/IMG_8950.JPG",
      imageAlt: "An engineering bench with test equipment and monitors",
      letter: "D",
      title: "Engineering & IT Support",
      description:
        "Technical professionals for software, testing, systems, and field-service needs.",
      examples: [
        "Software Engineers",
        "Software QA Engineers",
        "Network Test Engineers",
        "Field Service Engineers",
        "Technical Support Specialists",
      ],
    },
    {
      key: "packaging",
      image: "/images/who-team.jpeg",
      imageAlt: "The packing area of the ITS facility, with cartons staged for outbound",
      letter: "E",
      title: "Packaging & Fulfillment",
      description:
        "Staffing for packaging, kitting, labeling, inspection, and outbound preparation.",
      examples: [
        "Packaging Associates",
        "Kitting Operators",
        "Labeling & Inspection Staff",
        "Material Handlers",
        "Packaging Leads",
      ],
    },
    {
      key: "warehouse",
      image: "/images/who-warehouse.jpeg",
      imageAlt: "Storage racking and staged pallets on the ITS warehouse floor",
      letter: "F",
      title: "Warehouse & Logistics",
      description:
        "Personnel supporting receiving, storage, inventory movement, and distribution operations.",
      examples: [
        "Forklift Operators",
        "Warehouse Associates",
        "Shipping & Receiving Staff",
        "Inventory Control Specialists",
        "Warehouse Coordinators",
      ],
    },
  ],
  note: "These are representative business environments and roles ITS recruits for. They are not a statement of current headcount, candidates on the bench, or placements made in every role.",
};

/** 04 — what happens after the start date. */
export const ongoing = {
  eyebrow: "Ongoing Workforce Support",
  title: "Our Work Continues After the Start Date.",
  copy: "Ongoing workforce management means consistent follow-through — not just filling an opening. ITS coordinates employee administration, attendance matters, workforce changes, and regular communication throughout the assignment.",
  items: [
    {
      key: "attendance",
      step: "01",
      title: "Attendance & Coverage",
      description:
        "Follow up on attendance and support replacement staffing when coverage requirements change.",
    },
    {
      key: "relations",
      step: "02",
      title: "Employee Relations & HR Support",
      description:
        "Respond to employee questions, employment issues, and HR administration needs.",
    },
    {
      key: "payroll",
      step: "03",
      title: "Payroll & Benefits Administration",
      description: "Manage payroll, applicable benefits, PTO, and related employment records.",
    },
    {
      key: "coordination",
      step: "04",
      title: "Client Coordination & Reporting",
      description:
        "Share agreed updates on staffing needs, hours, employee status, and follow-up items.",
    },
  ],
  note: "Under Staffing & Workforce Management the client directs daily work, operating procedures and performance targets. ITS does not own production or quality KPIs on this service.",
};

/** 05 — NEMO, the internal system. */
export const nemo = {
  eyebrow: "Workforce Visibility",
  title: "Connected Information for Better Workforce Management.",
  copy: "NEMO is an internal ITS workforce and operations management platform that supports organized workforce records, attendance visibility, issue tracking, and management reporting.",
  items: [
    {
      key: "records",
      title: "Workforce Records",
      description: "Employee and assignment information to support administration.",
    },
    {
      key: "attendance",
      title: "Attendance Visibility",
      description: "Attendance and shift-related information for workforce coordination.",
    },
    {
      key: "issues",
      title: "Issue Tracking",
      description: "Documented issues, assigned follow-up, and resolution status.",
    },
    {
      key: "reporting",
      title: "Management Reporting",
      description:
        "Structured workforce information for internal review and client communication.",
    },
  ],
  // TODO(owner): an approved, redacted screenshot of NEMO would replace the
  // drawing below. Until one exists, the page shows a labelled illustration
  // rather than an invented dashboard.
  caption: "Illustration of the NEMO interface — not live data.",
  note: "NEMO is an internal ITS capability that supports the service. It is not a product sold to clients.",
  link: { label: "See how NEMO runs across our sites", href: "/case-studies/nemo-workforce-system" },
};

/** 06 — the warehouse case, which now exists. */
export const caseTeaser = {
  eyebrow: "Experience in Action",
  title: "Workforce Support for Warehouse Operations.",
  copy: "Explore how staffing and ongoing workforce support can address recruiting needs, employee administration, attendance coordination, workforce coverage, and client reporting in warehouse environments.",
  cardTitle: "Warehouse Staffing & Workforce Support",
  cta: { label: "View Case Study", href: "/case-studies/warehouse-operations" },
};

/** Closing CTA. */
export const closing = {
  title: "Build a Workforce Program That Works for Your Business.",
  copy: "From recruiting and onboarding to payroll, benefits, employee support, and workforce reporting, ITS provides the ongoing management behind your team.",
  cta: { label: "Request Workforce Support", href: "/contact" },
};
