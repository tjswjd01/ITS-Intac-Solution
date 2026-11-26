/**
 * Managed Operations page wording.
 *
 * Nov 2026 repositioning: this page is about ITS running a function end to
 * end, in any environment. The mobile-device refurbishment detail (process
 * steps, equipment, KPIs) moved to /case-studies/mobile-refurbishment, where
 * it is a proof point rather than the identity of the business.
 *
 * Scope rule (owner brief): ITS manages the wider function — workforce,
 * supervisors, processes, systems and KPIs — within the agreed scope. Nothing
 * here promises a scope that has not been contracted.
 */

export const hero = {
  eyebrow: "Managed Operations",
  headline: "Managing Operations. Driving Performance.",
  headlineAccent: "Taking Responsibility.",
  copy: "Hand over a function and ITS carries it: the workforce, the supervisors, the process, the quality and the reporting, within the scope we agree.",
  primary: { label: "Discuss Your Operation", href: "/contact" },
  secondary: { label: "See It in Practice", href: "/case-studies/mobile-refurbishment" },
};

export const managed = {
  eyebrow: "What We Take On",
  title: "Everything the Function Needs to Run.",
  copy: "Under Managed Operations, each of these sits with ITS. You keep the business decisions; we carry the operation.",
  items: [
    {
      key: "workforce",
      title: "Workforce",
      description: "Recruiting, employment, onboarding, attendance and backfill for the whole team.",
    },
    {
      key: "supervision",
      title: "Supervisors & Shifts",
      description: "Shift leads and coordinators employed and managed by ITS, across every line.",
    },
    {
      key: "process",
      title: "Process",
      description: "Documented workflows and standard work, so output does not depend on who is on shift.",
    },
    {
      key: "quality",
      title: "Quality",
      description: "Inspection and QA built into the flow, with defined checkpoints and rework paths.",
    },
    {
      key: "equipment",
      title: "Equipment & Automation",
      description: "Line equipment and AMR robots specified, integrated and serviced where the scope calls for it.",
    },
    {
      key: "reporting",
      title: "Reporting",
      description: "Productivity, quality and attendance reported on an agreed cadence through NEMO.",
    },
  ],
} as const;

export const applications = {
  eyebrow: "Where It Applies",
  title: "Any Operation Built on People and Process.",
  copy: "The model is the same whatever the floor runs: a defined scope, an ITS-managed team, and reporting against agreed measures.",
  items: [
    {
      key: "refurbishment",
      title: "Device Refurbishment",
      description: "Receiving, grading, repair, testing and packing on a mobile-device line.",
      proof: { label: "Read the case", href: "/case-studies/mobile-refurbishment" },
    },
    {
      key: "logistics",
      title: "Logistics & Warehouse",
      description: "Receiving, put-away, picking, inventory accuracy and outbound staging.",
    },
    {
      key: "production",
      title: "Production & Assembly",
      description: "Line staffing, standard work, changeover support and output tracking.",
    },
    {
      key: "qa-packaging",
      title: "QA & Packaging",
      description: "Inspection, functional checks, kitting, labeling and fulfillment preparation.",
    },
  ],
} as const;

export const caseTeaser = {
  eyebrow: "Proof",
  title: "A Mobile-Device Line, Run End to End.",
  copy: "ITS operates a mobile-device refurbishment line in Texas: a twelve-step flow from receiving to shipping, equipment built in house, and quality reported against agreed measures. It is the clearest example of what Managed Operations covers.",
  cta: { label: "Read the Case Study", href: "/case-studies/mobile-refurbishment" },
  points: [
    "Twelve-step standardized flow",
    "Equipment designed and built in house",
    "Workforce, supervision and QA under one owner",
  ],
};

export const closing = {
  title: "Tell Us Which Function to Take On.",
  copy: "Describe the operation, the volume and the measures that matter. We will come back with the scope ITS would carry and how it would be reported.",
  label: "Discuss Your Operation",
};
