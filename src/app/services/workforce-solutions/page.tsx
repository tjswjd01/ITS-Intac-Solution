import type { Metadata } from "next";

import Header from "@/components/Header";
import ScopeSplit from "@/components/site/ScopeSplit";
import CompaniesWeSupport from "@/components/services/workforce-solutions/CompaniesWeSupport";
import IndustrySupportAreas from "@/components/services/workforce-solutions/IndustrySupportAreas";
import IssuePreventionVisibility from "@/components/services/workforce-solutions/IssuePreventionVisibility";
import WorkforceAdvantage from "@/components/services/workforce-solutions/WorkforceAdvantage";
import WorkforceCTA from "@/components/services/workforce-solutions/WorkforceCTA";
import WorkforceSolutionsHero from "@/components/services/workforce-solutions/WorkforceSolutionsHero";

export const metadata: Metadata = {
  title: "Staffing & Workforce Management | We Find the People. We Manage the Work.",
  description:
    "ITS is the employer of record: we recruit, employ and administer the workforce and report on it, while your team keeps the process and the work direction set by the contract.",
  alternates: { canonical: "/services/workforce-solutions" },
};

export default function WorkforceSolutionsPage() {
  return (
    <main className="page-shell bg-white">
      <Header />

      <WorkforceSolutionsHero />

      <ScopeSplit
        modelKey="staffing"
        index={1}
        eyebrow="What We Take On"
        title="We Employ the Workforce. You Keep the Work."
        copy="Under Staffing, ITS is the employer of record and carries everything that comes with employing people — payroll, benefits, attendance, replacements, employee issues and workforce reporting. Your team directs the daily work and stays responsible for the operational result."
      />

      <WorkforceAdvantage />

      <IssuePreventionVisibility />

      <IndustrySupportAreas />

      <CompaniesWeSupport />

      <WorkforceCTA />
    </main>
  );
}
