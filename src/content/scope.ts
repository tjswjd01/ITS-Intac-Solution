/**
 * The scope model: how much of an operation ITS takes on.
 *
 * This is the site's spine. It shows where the client's responsibility ends
 * and ITS's begins, which is what "total workforce and operations
 * management" means in practice.
 *
 * Owner-approved 2026-11-26. The eleven responsibilities and their owners
 * come from the owner's comparison table; do not soften or re-split them:
 * - Direct Placement: ITS finds the talent. The client employs and manages.
 * - Staffing & Workforce Management: ITS carries everything about the people
 *   — employment, payroll, benefits, attendance, replacements, employee
 *   issues and workforce reporting. The client directs the daily work and
 *   stays responsible for operational performance.
 * - Managed Operations: workforce management plus the contracted operation
 *   itself and its performance. Where ITS directly employs the workforce it
 *   also carries payroll, benefits, attendance, replacements and employee
 *   administration.
 * The distinction is not only who manages the employees; it is who is
 * accountable for the operational result.
 */

export type Owner = "its" | "its-support" | "its-when-employer" | "client";

export const ownerLabel: Record<Owner, string> = {
  its: "ITS",
  "its-support": "ITS supports",
  "its-when-employer": "ITS, when ITS employs",
  client: "You",
};

/** The three stages of responsibility, in the order a client hands them over. */
export const scopeStages = [
  { key: "talent", label: "Finding the talent" },
  { key: "workforce", label: "Managing the workforce" },
  { key: "operation", label: "Running the operation" },
] as const;

export type ScopeStageKey = (typeof scopeStages)[number]["key"];

export const scopeAreas = [
  { key: "sourcing", stage: "talent", label: "Sourcing & screening", note: "Finding and vetting candidates" },
  { key: "placement", stage: "talent", label: "Recruiting & placement", note: "Offer stage and start" },
  { key: "employment", stage: "workforce", label: "Employment, payroll & benefits", note: "Employer of record" },
  { key: "attendance", stage: "workforce", label: "Attendance & replacement staffing", note: "Coverage when someone is out" },
  { key: "people", stage: "workforce", label: "Employee issues & workforce management", note: "Day-to-day people matters" },
  { key: "workforce-reporting", stage: "workforce", label: "Workforce reporting", note: "Headcount, hours, turnover" },
  { key: "direction", stage: "operation", label: "Daily work direction on site", note: "Who tells the floor what to do" },
  { key: "kpi", stage: "operation", label: "Output, defect rate & quality KPIs", note: "The operating numbers" },
  { key: "process", stage: "operation", label: "Operating process management", note: "Workflows and methods" },
  { key: "issues", stage: "operation", label: "Customer service & operational issues", note: "When something goes wrong" },
  { key: "performance", stage: "operation", label: "Overall operational performance", note: "Accountability for the result" },
] as const satisfies readonly { key: string; stage: ScopeStageKey; label: string; note: string }[];

export type ScopeAreaKey = (typeof scopeAreas)[number]["key"];

export type ScopeModel = {
  key: string;
  title: string;
  summary: string;
  href: string;
  /** True for the model that covers the most, shown as the anchor column. */
  widest?: boolean;
  owners: Record<ScopeAreaKey, Owner>;
};

export const scopeModels: ScopeModel[] = [
  {
    key: "direct-hire",
    title: "Direct Placement",
    summary: "We find the talent.",
    href: "/services/direct-hire",
    owners: {
      sourcing: "its",
      placement: "its-support",
      employment: "client",
      attendance: "client",
      people: "client",
      "workforce-reporting": "client",
      direction: "client",
      kpi: "client",
      process: "client",
      issues: "client",
      performance: "client",
    },
  },
  {
    key: "staffing",
    title: "Staffing & Workforce Management",
    summary: "We manage the workforce.",
    href: "/services/workforce-solutions",
    owners: {
      sourcing: "its",
      placement: "its",
      employment: "its",
      attendance: "its",
      people: "its",
      "workforce-reporting": "its",
      direction: "client",
      kpi: "client",
      process: "client",
      issues: "client",
      performance: "client",
    },
  },
  {
    key: "managed-operations",
    title: "Managed Operations",
    summary: "We run the operation.",
    href: "/services/operations",
    widest: true,
    owners: {
      sourcing: "its",
      placement: "its",
      employment: "its-when-employer",
      attendance: "its",
      people: "its",
      "workforce-reporting": "its",
      direction: "its",
      kpi: "its",
      process: "its",
      issues: "its",
      performance: "its",
    },
  },
];

/** The three models as cards: the approved headline message for each. */
export const engagementModels: {
  key: string;
  index: string;
  eyebrow: string;
  headline: string;
  copy: string;
  /** Stages this model carries, used for the three-segment strip. */
  stages: ScopeStageKey[];
  points: string[];
  href: string;
  linkLabel: string;
  tone: "light" | "accent" | "dark";
}[] = [
  {
    key: "direct-hire",
    index: "01",
    eyebrow: "Direct Placement",
    headline: "We Find the Talent.",
    copy: "ITS handles sourcing and screening, helping you save time and hire the right people. Your company employs and manages the team.",
    stages: ["talent"],
    points: ["Sourcing & screening", "Recruiting & placement support"],
    href: "/services/direct-hire",
    linkLabel: "Explore Direct Placement",
    tone: "light",
  },
  {
    key: "staffing",
    index: "02",
    eyebrow: "Staffing & Workforce Management",
    headline: "We Manage the Workforce.",
    copy: "ITS manages recruiting, employment, payroll, benefits, attendance, replacement staffing, employee issues and workforce reporting. Your company directs daily operations and remains responsible for operational performance.",
    stages: ["talent", "workforce"],
    points: [
      "Employment, payroll & benefits",
      "Attendance & replacement staffing",
      "Employee issues & workforce reporting",
    ],
    href: "/services/workforce-solutions",
    linkLabel: "Explore Staffing & Workforce Management",
    tone: "accent",
  },
  {
    key: "managed-operations",
    index: "03",
    eyebrow: "Managed Operations",
    headline: "We Run the Operation.",
    copy: "ITS provides integrated workforce and operational management, including staffing administration, onsite supervision, process control, quality, productivity and KPI reporting. When ITS directly employs the workforce, we also manage payroll, benefits, attendance, replacements and employee administration.",
    stages: ["talent", "workforce", "operation"],
    points: [
      "Onsite supervision & process control",
      "Output, defect rate & quality KPIs",
      "Overall operational performance",
    ],
    href: "/services/operations",
    linkLabel: "Explore Managed Operations",
    tone: "dark",
  },
];

export const scopeSection = {
  eyebrow: "How Much We Take On",
  title: "Find the Right Engagement Model.",
  copy: "The difference is not only who manages the employees. It is who is accountable for the operational result.",
  footnote:
    "Each model describes the standard scope. Under Managed Operations the employment structure and the operational responsibility follow the scope agreed in the contract.",
  cta: { label: "Talk Through Your Scope", href: "/contact" },
};
