import type { Metadata } from "next";

import Header from "@/components/Header";
import CaseMetricCards from "@/components/case-studies/CaseMetricCards";
import CaseStudyHero from "@/components/case-studies/CaseStudyHero";
import MoreCases from "@/components/case-studies/MoreCases";
import WarehouseIntroSections from "@/components/case-studies/WarehouseIntroSections";
import { CtaBanner } from "@/components/site/primitives";

import { warehouseOperations } from "@/content/caseStudies";

export const metadata: Metadata = {
  title: "Case Study: A Warehouse Workforce That Holds Its Shift",
  description:
    "How ITS staffs and manages a logistics warehouse workforce: recruiting, employment administration, attendance, replacement staffing and an onsite manager, with the client directing the operation.",
  alternates: { canonical: "/case-studies/warehouse-operations" },
};

/**
 * The logistics staffing account, written from the LX Pantos proposal
 * material and built from the same sections as the refurbishment case. The
 * figures carry a note: the owner confirms the period and the client's
 * agreement before they are published.
 */
export default function WarehouseOperationsCaseStudy() {
  return (
    <main className="page-shell">
      <Header variant="dark" />

      <CaseStudyHero
        backHref="/services/workforce-solutions"
        backLabel="Staffing & Workforce Management"
        eyebrow="Case Study"
        title={warehouseOperations.hero.title}
        accent={warehouseOperations.hero.accent}
        copy={warehouseOperations.hero.copy}
      />

      <WarehouseIntroSections />

      <CaseMetricCards
        eyebrow={warehouseOperations.figures.eyebrow}
        title={warehouseOperations.figures.title}
        description="What the account has held across the managed warehouse workforce."
        items={warehouseOperations.figures.items}
        note={warehouseOperations.figures.note}
      />

      <MoreCases currentSlug="warehouse-operations" />

      <CtaBanner
        title={warehouseOperations.closing.title}
        copy={warehouseOperations.closing.copy}
        label={warehouseOperations.closing.label}
      />
    </main>
  );
}
