/**
 * Case studies.
 *
 * Three cases sit under /case-studies: the mobile-device refurbishment line,
 * the LX Pantos warehouse operation, and NEMO, the workforce system ITS built
 * for its own sites.
 *
 * The refurbishment case keeps its copy inside its own section components,
 * which is where it has always lived; this file holds the index and the two
 * newer cases.
 *
 * House rule: nothing here is written to impress. Every figure has to come
 * from a record the owner can point at, and anything taken from a proposal
 * rather than a published record carries a note saying so. Where a fact is
 * missing, the copy describes the method instead of inventing the number.
 */

export type CaseStudyCard = {
  slug: string;
  href: string;
  eyebrow: string;
  title: string;
  summary: string;
  tags: readonly string[];
  /** Omit to render the NEMO interface drawing instead of a photograph. */
  image?: string;
  alt?: string;
};

export const caseStudiesIndex = {
  eyebrow: "Case Studies",
  title: "Operations We Run, in Detail.",
  copy: "Three accounts of how ITS works: a refurbishment line managed end to end, a warehouse operation staffed and supervised onsite, and the system we built to manage the people behind both.",
  items: [
    {
      slug: "mobile-refurbishment",
      href: "/case-studies/mobile-refurbishment",
      eyebrow: "Managed Operations",
      title: "A Mobile-Device Line, Run End to End",
      summary:
        "A twelve-step refurbishment workflow in Texas — receiving to shipping — with ITS-built equipment, inspection at every checkpoint, and reporting against customer-defined measures.",
      tags: ["Managed Operations", "Refurbishment", "Quality & KPI"],
      image: "/images/IMG_E8915.JPG",
      alt: "A row of refurbishment machines built by ITS on the operations floor",
    },
    {
      slug: "warehouse-operations",
      href: "/case-studies/warehouse-operations",
      eyebrow: "Staffing & Workforce Management",
      title: "A Warehouse Workforce That Holds Its Shift",
      summary:
        "Logistics staffing for LX Pantos: recruiting, employment administration, shift coverage and an onsite manager, with replacement staffing handled before the floor feels it.",
      tags: ["Workforce Management", "Logistics", "Onsite Supervision"],
      image: "/images/who-warehouse.jpeg",
      alt: "Warehouse floor with pallets staged for outbound handling",
    },
    {
      slug: "nemo-workforce-system",
      href: "/case-studies/nemo-workforce-system",
      eyebrow: "Internal Systems",
      title: "NEMO: The System Behind the Workforce",
      summary:
        "ITS built its own workforce and site management system so headquarters and site managers see attendance, coverage and open issues the same way, on every site it runs.",
      tags: ["Workforce Management", "Internal Tooling", "Reporting"],
    },
  ] satisfies readonly CaseStudyCard[],
};

/* ------------------------------------------------------------------ */
/* 01 — Warehouse operation (LX Pantos)                                 */
/* ------------------------------------------------------------------ */

export const warehouseOperations = {
  hero: {
    eyebrow: "Case Study / Staffing & Workforce Management",
    title: "A Warehouse Workforce",
    accent: "That Holds Its Shift.",
    copy: "ITS staffs and manages a logistics warehouse workforce for LX Pantos: recruiting, employment administration, attendance, shift coverage and onsite supervision sit with ITS, while the client directs the daily operation.",
    second:
      "The work of this account is not placement. It is keeping a shift covered, day after day, and replacing people fast enough that the floor does not feel the gap.",
  },

  scope: {
    eyebrow: "Operational Scope",
    title: "What ITS Carries on This Account.",
    copy: "Under Staffing & Workforce Management, ITS employs the workforce and manages everything that keeps it in place. The client directs daily operations and remains responsible for operational performance.",
    items: [
      {
        key: "recruiting",
        title: "Recruiting & Deployment",
        description: "Sourcing, screening and deploying warehouse staff for the roles and shifts the operation runs.",
      },
      {
        key: "employment",
        title: "Employment & Payroll Administration",
        description: "Employment, payroll, benefits and the employee records that go with them.",
      },
      {
        key: "attendance",
        title: "Attendance & Shift Coverage",
        description: "Daily attendance, shift coordination and coverage against the staffing plan.",
      },
      {
        key: "replacement",
        title: "Replacement Staffing",
        description: "A standby pool and a defined response window for absences and departures.",
      },
      {
        key: "onsite",
        title: "Onsite Management",
        description: "A dedicated ITS manager on the floor as the single point of contact for the client.",
      },
      {
        key: "reporting",
        title: "Workforce Reporting",
        description: "Attendance, coverage and workforce issues reported to the client and visible to ITS headquarters.",
      },
    ],
  },

  practices: {
    eyebrow: "How It Works",
    title: "Coverage Is a Process, Not a Promise.",
    copy: "Warehouse operations fail on absence before they fail on skill. The account is built around that.",
    items: [
      {
        title: "A standby pool, not a job posting",
        description:
          "Replacements are recruited and ready before they are needed, so an absence is filled from a pool rather than a search.",
      },
      {
        title: "A defined response window",
        description:
          "Urgent replacement is handled within 24 to 48 hours, which is what lets the client plan a shift rather than react to it.",
      },
      {
        title: "A manager who is already there",
        description:
          "An ITS manager is on site, so attendance, issues and shift changes are handled on the floor instead of over email.",
      },
      {
        title: "Reporting both sides can see",
        description:
          "Attendance and workforce activity are recorded in NEMO, so the client and ITS headquarters work from the same record.",
      },
    ],
  },

  // TODO(owner): these come from the LX Pantos logistics staffing proposal.
  // Confirm the measurement period and that the client is content to see them
  // published before this section goes live.
  figures: {
    eyebrow: "Account Record",
    title: "What the Account Has Held.",
    items: [
      { value: "96%+", label: "Attendance rate", description: "Across the managed warehouse workforce." },
      { value: "Under 4%", label: "Turnover", description: "Among the workforce ITS employs on the account." },
      { value: "24–48 hrs", label: "Urgent replacement", description: "From notice to a replacement on the floor." },
      { value: "620", label: "Workforce scale", description: "Total managed headcount recorded for the account." },
    ],
    note: "Figures recorded in the LX Pantos logistics staffing proposal. Period and client approval to be confirmed before publication.",
  },

  closing: {
    title: "Need a Shift Covered Every Day?",
    copy: "Tell us the roles, the shifts and the coverage the operation needs. ITS can set out how the workforce would be employed, supervised and reported.",
    label: "Discuss Your Workforce",
  },
};

/* ------------------------------------------------------------------ */
/* 02 — NEMO, the workforce system                                      */
/* ------------------------------------------------------------------ */

export const nemoCase = {
  hero: {
    eyebrow: "Case Study / Internal Systems",
    title: "NEMO:",
    accent: "The System Behind the Workforce.",
    copy: "ITS built its own workforce and site management system because managing several hundred people across sites on spreadsheets and phone calls does not hold. NEMO is what headquarters and site managers both look at.",
    second:
      "It is internal infrastructure, not a product ITS sells. It exists so that attendance, coverage and open issues are recorded once and read the same way by everyone accountable for them.",
  },

  problem: {
    eyebrow: "Why It Exists",
    title: "Workforce Management Fails in the Gaps.",
    copy: "An operation rarely fails at the task. It fails between the floor and the office: an absence nobody logged, a replacement nobody tracked, an issue that was handled verbally and never recorded. NEMO closes those gaps by making the record the same for the site manager and for headquarters.",
    items: [
      {
        title: "One record, two readers",
        description: "Site managers enter what happened; headquarters sees it without asking for it.",
      },
      {
        title: "Attendance as it happens",
        description: "Attendance and working hours are recorded against the shift, not reconstructed later.",
      },
      {
        title: "Issues that stay open until closed",
        description: "Employee and site issues carry an owner and a status rather than living in a conversation.",
      },
    ],
  },

  capabilities: {
    eyebrow: "What NEMO Covers",
    title: "The People Side of an Operation.",
    copy: "NEMO supports workforce coordination, attendance visibility, issue tracking and organized operational records across the sites ITS manages.",
    items: [
      { title: "Attendance & Working Hours", description: "Attendance, hours and shift activity recorded against the staffing plan." },
      { title: "Staffing & Replacement", description: "Coverage, staffing gaps and the follow-up on replacements." },
      { title: "Employee & Site Issues", description: "Issue records with assigned ownership, status and resolution." },
      { title: "Benefits & Employee Records", description: "Employee administration for the workforce ITS employs." },
      { title: "Operating Status", description: "Headcount and site status visible to headquarters and site management." },
      { title: "Workforce Reporting", description: "Consolidated records and reporting for management oversight." },
    ],
    note: "NEMO supports the people side of execution. Production and quality measures are governed by the agreed operating process and reporting structure.",
  },

  // TODO(owner): scale figures come from internal proposals. Confirm before
  // they are published, and confirm whether vendor-workforce coverage should
  // be stated publicly.
  scale: {
    eyebrow: "In Use",
    title: "Where It Runs.",
    items: [
      { value: "~500", label: "People managed", description: "The workforce ITS employs directly across its operations." },
      { value: "Site + HQ", label: "Who sees it", description: "Site managers and headquarters work from the same record." },
      { value: "Built in house", label: "Who made it", description: "Developed by ITS for its own operations, not licensed in." },
    ],
    note: "Scale recorded in internal ITS operating material. Confirm before publication.",
  },

  closing: {
    title: "Want This Visibility on Your Site?",
    copy: "NEMO is not sold separately. It comes with the operations and workforce ITS manages. Tell us what you need to see, and we will set out how the account would be reported.",
    label: "Discuss Your Operation",
  },
};
