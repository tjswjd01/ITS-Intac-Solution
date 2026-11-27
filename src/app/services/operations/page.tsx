import type { Metadata } from "next";

import Header from "@/components/Header";

import OperationsHero from "./OperationsHero";
import OperationsCaseTeaser from "@/components/operations/OperationsCaseTeaser";
import OperationsApproach from "@/components/operations/OperationsApproach";
import OperationsManagedScope from "@/components/operations/OperationsManagedScope";
import OperationsWorkforceRoles from "@/components/operations/OperationsWorkforceRoles";
import NEMOPlatform from "@/components/services/operations/NEMOPlatform";
import { closing } from "@/content/managedOperations";
import { CtaBanner } from "@/components/site/primitives";

export const metadata: Metadata = {
  title: "Managed Operations | Managing Operations. Driving Performance.",
  description:
    "ITS takes on a whole function: the workforce, the supervisors, the process, the quality and the reporting, within an agreed scope, in logistics, production, QA and device refurbishment.",
  alternates: { canonical: "/services/operations" },
};

// Nov 2026: rebuilt on the owner's content structure. Five sections, each
// answering one question once: what ITS takes on, who does the work, how it
// is managed, how the workforce stays visible, and where it has been done.
// "Where It Applies" and the generic workforce section are retired — they
// repeated section 01, and standalone warehouse staffing belongs on
// /services/workforce-solutions.
// Surfaces alternate: navy hero, white, off-white, navy, white, off-white.
export default function OperationsPage() {
  return (
    <main className="page-shell">
      <Header variant="dark" />

      <OperationsHero />
      <OperationsManagedScope />
      <OperationsWorkforceRoles />
      <OperationsApproach />
      <NEMOPlatform />
      <OperationsCaseTeaser />

      <CtaBanner title={closing.title} copy={closing.copy} label={closing.label} />
    </main>
  );
}
