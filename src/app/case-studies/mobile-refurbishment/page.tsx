import type { Metadata } from "next";

import Header from "@/components/Header";
import CaseStudyHero from "@/components/case-studies/CaseStudyHero";
import MoreCases from "@/components/case-studies/MoreCases";
import MobileRefurbishmentIntro from "@/components/services/operations/MobileRefurbishmentIntro";
import QualityAssuranceIntro from "@/components/services/operations/QualityAssuranceIntro";
import RBKPI from "@/components/services/operations/RBKPI";
import RBProcess from "@/components/services/operations/RBProcess";
import RBTechnology from "@/components/services/operations/RBTechnology";
import { CtaBanner } from "@/components/site/primitives";

export const metadata: Metadata = {
  title: "Case Study: A Mobile-Device Refurbishment Line, Run End to End",
  description:
    "How ITS runs a mobile-device refurbishment line in Texas: a twelve-step flow from receiving to shipping, equipment built in house, and quality reported against agreed measures.",
  alternates: { canonical: "/case-studies/mobile-refurbishment" },
};

// Nov 2026: the operating detail that used to sit on /services/operations.
// Here it is a proof point for Managed Operations, not the company identity.
//
// The Packaging & Operational Support block was removed rather than restyled:
// it repeated the staffing pitch at the foot of a refurbishment case, and
// packing belongs to the workflow above as step 12.
export default function MobileRefurbishmentCaseStudy() {
  return (
    <main className="page-shell">
      <Header variant="dark" />

      <CaseStudyHero />
      <MobileRefurbishmentIntro />
      <RBProcess />
      <RBTechnology />
      <RBKPI />
      <QualityAssuranceIntro />

      <MoreCases currentSlug="mobile-refurbishment" />

      <CtaBanner
        title="Want This Model Applied to Your Operation?"
        copy="Tell us about the function, volume, quality standards, and performance measures that matter to your business. ITS can discuss an appropriate management scope and operating approach."
        label="Discuss Your Operation"
      />
    </main>
  );
}
