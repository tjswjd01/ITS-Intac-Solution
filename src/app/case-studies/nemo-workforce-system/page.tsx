import type { Metadata } from "next";

import Header from "@/components/Header";
import CaseMetricCards from "@/components/case-studies/CaseMetricCards";
import CaseStudyHero from "@/components/case-studies/CaseStudyHero";
import MoreCases from "@/components/case-studies/MoreCases";
import NemoIntroSections from "@/components/case-studies/NemoIntroSections";
import { CtaBanner } from "@/components/site/primitives";

import { nemoCase } from "@/content/caseStudies";

export const metadata: Metadata = {
  title: "Case Study: NEMO, the System Behind the Workforce",
  description:
    "Why ITS built its own workforce and site management system, what it records, and how site managers and headquarters read the same attendance, coverage and issue records.",
  alternates: { canonical: "/case-studies/nemo-workforce-system" },
};

/**
 * NEMO as a case, not a product page: it is internal infrastructure and is
 * not sold separately. Nothing here states a production or quality figure —
 * NEMO covers the people side of an operation.
 */
export default function NemoCaseStudy() {
  return (
    <main className="page-shell">
      <Header variant="dark" />

      <CaseStudyHero
        backHref="/services/operations"
        backLabel="Managed Operations"
        eyebrow="Case Study"
        title={nemoCase.hero.title}
        accent={nemoCase.hero.accent}
        copy={nemoCase.hero.copy}
      />

      <NemoIntroSections />

      <CaseMetricCards
        eyebrow={nemoCase.scale.eyebrow}
        title={nemoCase.scale.title}
        description={nemoCase.capabilities.note}
        items={nemoCase.scale.items}
        note={nemoCase.scale.note}
      />

      <MoreCases currentSlug="nemo-workforce-system" />

      <CtaBanner
        title={nemoCase.closing.title}
        copy={nemoCase.closing.copy}
        label={nemoCase.closing.label}
      />
    </main>
  );
}
