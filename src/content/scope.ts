/**
 * The scope model: how much of an operation ITS takes on.
 *
 * This is the site's spine. It shows where the client's responsibility ends
 * and ITS's begins, which is what "total workforce and operations
 * management" means in practice. The three models are the same ones named on
 * the Direct Placement page, so the two must stay in step.
 *
 * Business accuracy rules (owner brief):
 * - Direct Placement: ITS runs the search; the client employs the hire.
 * - Staffing: ITS is the employer of record. Day-to-day work direction
 *   depends on the assignment and contract, so supervision is "shared".
 * - Managed Operations: ITS may run the wider function within an agreed
 *   scope. Nothing here promises a scope that has not been contracted.
 */

export type Owner = "its" | "shared" | "client" | "n/a";

export const scopeAreas = [
  { key: "recruiting", label: "Recruiting", note: "Sourcing, screening, presentation" },
  { key: "employment", label: "Employment & Payroll", note: "Employer of record, benefits, tax" },
  { key: "supervision", label: "On-Site Supervision", note: "Shift leads, scheduling, attendance" },
  { key: "process", label: "Process & Quality", note: "Workflows, QA, productivity" },
  { key: "equipment", label: "Equipment & Automation", note: "Line equipment, AMR robots" },
  { key: "reporting", label: "Reporting", note: "KPIs and operational visibility" },
] as const;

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
    key: "managed-operations",
    title: "Managed Operations",
    summary: "ITS runs the operation.",
    href: "/services/operations",
    widest: true,
    owners: {
      recruiting: "its",
      employment: "its",
      supervision: "its",
      process: "its",
      equipment: "its",
      reporting: "its",
    },
  },
  {
    key: "staffing",
    title: "Staffing & Workforce Management",
    summary: "ITS employs the workforce.",
    href: "/services/workforce-solutions",
    owners: {
      recruiting: "its",
      employment: "its",
      supervision: "shared",
      process: "client",
      equipment: "n/a",
      reporting: "its",
    },
  },
  {
    key: "direct-hire",
    title: "Direct Placement",
    summary: "You employ the hire.",
    href: "/services/direct-hire",
    owners: {
      recruiting: "its",
      employment: "client",
      supervision: "client",
      process: "client",
      equipment: "n/a",
      reporting: "n/a",
    },
  },
];

export const ownerLabel: Record<Owner, string> = {
  its: "ITS",
  shared: "Shared",
  client: "You",
  "n/a": "—",
};

export const scopeSection = {
  eyebrow: "How Much We Take On",
  title: "Find the Right Engagement Model.",
  copy: "The three engagement models differ in one thing: how much of the operation ITS carries. Start wherever you are today and move left as you hand over more.",
  footnote:
    "Supervision under Staffing depends on the assignment and contract. Managed Operations covers the scope agreed for the engagement.",
  cta: { label: "Talk Through Your Scope", href: "/contact" },
};
