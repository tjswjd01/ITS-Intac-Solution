/**
 * Managed Operations page wording.
 *
 * Structure and copy from the owner's content brief, 2026-11-27. The page
 * answers five questions in order and each one only once: what ITS takes on,
 * who does the work, how it is managed, how the workforce is kept visible,
 * and where it has been done.
 *
 * Scope rules carried from that brief:
 * - Equipment, automation and specific responsibilities apply only where the
 *   contract says so. Never imply ITS controls every asset or owns every
 *   outcome.
 * - The roles in section 02 are examples of what ITS can recruit, deploy or
 *   coordinate — not current headcount, certified staff or proven placements.
 * - NEMO is an internal workforce tool. It is not sold, and it does not
 *   measure every production figure.
 * - No volume, rate, result or KPI attainment appears anywhere on this page
 *   without project records behind it.
 */

export const hero = {
  eyebrow: "Managed Operations",
  headline: "We Manage the Operation.",
  headlineAccent: "You Focus on the Business.",
  copy: "ITS manages your workforce and daily operations within an agreed scope — from staffing and onsite supervision to process control, quality management, and performance reporting.",
  primary: { label: "Discuss Your Operation", href: "/contact" },
  secondary: { label: "See It in Practice", href: "/case-studies/mobile-refurbishment" },
};

/** 01 — what ITS takes responsibility for. */
export const managed = {
  eyebrow: "What We Take On",
  title: "Everything the Operation Needs, Managed Together.",
  copy: "ITS brings workforce, onsite supervision, operational processes, quality oversight, and reporting together under a defined management scope.",
  items: [
    {
      key: "workforce",
      title: "Workforce Management",
      description:
        "Recruiting, onboarding, employment administration, payroll, attendance, workforce coverage, and replacement staffing.",
    },
    {
      key: "supervision",
      title: "Onsite Supervision",
      description:
        "Shift leads, team coordination, daily execution oversight, and operational issue handling.",
    },
    {
      key: "process",
      title: "Process Management",
      description:
        "Documented workflows, standard procedures, process consistency, and work coordination across shifts.",
    },
    {
      key: "quality",
      title: "Quality Control",
      description:
        "Inspection checkpoints, quality standards, corrective actions, and rework management.",
    },
    {
      key: "equipment",
      title: "Equipment & Automation",
      description:
        "Equipment support, applicable refurbishment process automation, and facility AMRs where explicitly included in the scope.",
    },
    {
      key: "reporting",
      title: "Performance & Reporting",
      description:
        "Tracking productivity, quality, staffing and other customer-agreed indicators, with regular reporting and improvement follow-up.",
    },
  ],
};

/** 02 — the kinds of people an ITS-managed operation is staffed with. */
export const workforceRoles = {
  eyebrow: "The Workforce Behind the Operation",
  title: "Skilled People Behind Every Process.",
  copy: "ITS brings together technical, quality, materials, warehouse-related, and supervisory roles to support coordinated refurbishment and operational environments.",
  // Examples of what can be recruited, deployed or coordinated. Not a roster.
  note: "These are examples of roles ITS can recruit, deploy or coordinate according to the needs of the operation.",
  groups: [
    {
      key: "technical",
      title: "Technical Operations",
      roles: [
        "Device Repair & Refurbishment Technicians",
        "Testing & Diagnostic Technicians",
        "Refurbishment / Production Operators",
      ],
    },
    {
      key: "quality",
      title: "Quality Assurance",
      roles: ["Quality Inspectors", "QA Technicians", "Functional Testing Personnel"],
    },
    {
      key: "materials",
      title: "Materials, Inventory & Warehouse Support",
      roles: [
        "Material Handlers",
        "Inventory Control / Materials Coordinators",
        "Receiving & Shipping Associates",
        "Warehouse Associates",
        "Forklift Operators, where relevant to the operation",
      ],
    },
    {
      key: "leadership",
      title: "Operations & Shift Leadership",
      roles: ["Line Leads", "Shift Supervisors", "Operations / Production Coordinators"],
    },
  ],
};

/** 03 — how the function is run, stage by stage. */
export const approach = {
  eyebrow: "How We Manage the Operation",
  title: "One Team. One Operating Standard.",
  copy: "ITS aligns people, workflow execution, quality controls, and operational reporting to manage a defined function against agreed requirements.",
  stages: [
    {
      key: "build",
      step: "01",
      title: "Build & Deploy",
      description:
        "Agree the operating scope, staffing plan, responsibilities, training requirements and service-level or KPI expectations. Recruit, prepare and deploy the team.",
    },
    {
      key: "execute",
      step: "02",
      title: "Execute & Supervise",
      description:
        "Coordinate shifts and staffing coverage, oversee standardized workflows, and manage daily production or processing activity through designated supervision.",
    },
    {
      key: "monitor",
      step: "03",
      title: "Monitor & Report",
      description:
        "Track agreed measures such as throughput, quality, turnaround time, rework, attendance or workforce coverage, as applicable to the contract, and report to the client regularly.",
    },
    {
      key: "improve",
      step: "04",
      title: "Resolve & Improve",
      description:
        "Follow up on staffing and operational issues, implement corrective actions, review recurring problems, and refine execution against customer requirements.",
    },
  ],
  kpi: {
    title: "Client KPI alignment",
    // "May include": the measures are set by each contract, never published
    // here as achievements.
    copy: "Operational oversight is structured around client-agreed KPIs. For mobile-device refurbishment, relevant measures may include processing volume, first-pass quality, rework, turnaround time and shipment readiness. The measures that apply are the ones in the contract.",
  },
};

/** 04 — NEMO, the internal workforce tool. */
export const nemo = {
  eyebrow: "NEMO",
  title: "Visibility Into the Workforce Behind Every Operation.",
  copy: "NEMO is ITS's internal management platform supporting workforce coordination, attendance visibility, issue tracking, and organized operational records. It helps managers follow up on workforce activity and maintain accountability.",
  items: [
    {
      key: "attendance",
      title: "Attendance & Shift Tracking",
      description: "Employee attendance, staffing coverage and shift activity.",
    },
    {
      key: "replacement",
      title: "Staffing & Replacement Coordination",
      description: "Staffing gaps, replacement needs and the follow-up on both.",
    },
    {
      key: "issues",
      title: "Employee & Operational Issue Tracking",
      description: "Incident and issue records, assigned ownership, status and resolution.",
    },
    {
      key: "reporting",
      title: "Workforce Reporting",
      description: "Consolidated records and information for management oversight.",
    },
  ],
  note: "NEMO supports the people side of execution. Production and quality measures are governed by the agreed operating process and reporting structure. It is an internal tool, not a product ITS sells.",
};

/** 05 — the refurbishment operation as evidence. */
export const caseTeaser = {
  eyebrow: "Managed Operations in Action",
  sectionTitle: "See How We Run a Refurbishment Operation.",
  title: "Mobile-Device Refurbishment Operations",
  copy: "An example of how ITS combines technical capability, workforce administration and supervision, standardized workflows, quality oversight, and client-focused performance management within a mobile-device refurbishment operation.",
  cta: { label: "View Refurbishment Case Study", href: "/case-studies/mobile-refurbishment" },
  // Themes, not results. Any volume, rate or outcome stated here would need
  // project records behind it.
  themes: [
    {
      key: "technical",
      title: "Technical Capability",
      description:
        "Mobile-device receiving, grading, repair, testing and downstream preparation, with the equipment and in-house engineering that supports them.",
    },
    {
      key: "execution",
      title: "Client KPI & Operational Execution",
      description:
        "Defined workflows, operational supervision, quality checkpoints, reporting against customer-agreed measures and corrective-action follow-up.",
    },
    {
      key: "workforce",
      title: "Workforce Management & NEMO",
      description:
        "Role coordination, attendance and shift records, workforce issues, and management visibility supported by internal tools.",
    },
  ],
};

export const closing = {
  title: "Let's Discuss Your Operation.",
  copy: "Tell us about the function, workforce requirements, operating volume and performance measures that matter. We will work with you to define the appropriate management scope.",
  label: "Discuss Your Operation",
};
