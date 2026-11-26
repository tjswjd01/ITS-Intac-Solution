import type { Metadata } from "next";

import Header from "@/components/Header";

import OperationsHero from "./OperationsHero";
import OperationsApplications from "@/components/operations/OperationsApplications";
import OperationsCaseTeaser from "@/components/operations/OperationsCaseTeaser";
import OperationsManagedScope from "@/components/operations/OperationsManagedScope";
import NEMOPlatform from "@/components/services/operations/NEMOPlatform";
import WorkforceManagement from "@/components/services/operations/WorkforceManagement";
import { closing } from "@/content/managedOperations";
import { CtaBanner } from "@/components/site/primitives";

export const metadata: Metadata = {
  title: "Managed Operations | Managing Operations. Driving Performance.",
  description:
    "ITS takes on a whole function: the workforce, the supervisors, the process, the quality and the reporting, within an agreed scope, in logistics, production, QA and device refurbishment.",
  alternates: { canonical: "/services/operations" },
};

// Nov 2026: this page is about the managed-operations model in any
// environment. The mobile-device refurbishment detail (twelve-step flow,
// equipment, KPIs) lives at /case-studies/mobile-refurbishment.
// Surfaces alternate navy, white, off-white, white, off-white, white.
export default function OperationsPage() {
  return (
    <main className="page-shell">
      <Header variant="dark" />

      <OperationsHero />
      <OperationsManagedScope />
      <OperationsApplications />
      <WorkforceManagement />
      <NEMOPlatform />
      <OperationsCaseTeaser />

      <CtaBanner title={closing.title} copy={closing.copy} label={closing.label} />
    </main>
  );
}
