import type { Metadata } from "next";

import Header from "@/components/Header";
import ScopeRail from "@/components/site/ScopeRail";
import WorkforceCTA from "@/components/services/workforce-solutions/WorkforceCTA";
import WorkforceCaseTeaser from "@/components/services/workforce-solutions/WorkforceCaseTeaser";
import WorkforceLifecycle from "@/components/services/workforce-solutions/WorkforceLifecycle";
import WorkforceNemo from "@/components/services/workforce-solutions/WorkforceNemo";
import WorkforceOngoingSupport from "@/components/services/workforce-solutions/WorkforceOngoingSupport";
import WorkforceRoles from "@/components/services/workforce-solutions/WorkforceRoles";
import WorkforceSolutionsHero from "@/components/services/workforce-solutions/WorkforceSolutionsHero";

import { responsibility } from "@/content/workforceSolutions";

export const metadata: Metadata = {
  title: "Staffing & Workforce Management | We Manage the Workforce. You Direct the Work.",
  description:
    "ITS recruits, employs and administers the workforce behind your team — technicians, QA and test staff, corporate professionals, engineers, packaging and warehouse personnel — from onboarding and payroll to attendance, employee support and reporting.",
  alternates: { canonical: "/services/workforce-solutions" },
};

/**
 * Nov 2026: rebuilt below the hero on the owner's revision document. The
 * hero is untouched.
 *
 * What went: a six-card "Workforce Advantage" grid of adjectives, an
 * "Issue Prevention" section whose four cells each read "Screenshot
 * placeholder", an eight-item industry list that repeated the roles, and a
 * logo cloud of unnamed placeholder clients. What replaced them is the
 * employment lifecycle, the division of responsibility, the role directory,
 * ongoing support, NEMO and the warehouse case.
 */
export default function WorkforceSolutionsPage() {
  return (
    <main className="page-shell bg-white">
      <Header />

      <WorkforceSolutionsHero />

      <WorkforceLifecycle />

      <ScopeRail
        modelKey="staffing"
        index={2}
        eyebrow={responsibility.eyebrow}
        title={responsibility.title}
        copy={responsibility.copy}
        className="bg-its-offwhite py-14 md:py-18"
        footnote={responsibility.footnote}
      />

      <WorkforceRoles />

      <WorkforceOngoingSupport />

      <WorkforceNemo />

      <WorkforceCaseTeaser />

      <WorkforceCTA />
    </main>
  );
}
