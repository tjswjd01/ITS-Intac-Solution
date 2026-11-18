import type { Metadata } from "next";

import Header from "@/components/Header";
import CaseStudyHero from "@/components/case-studies/CaseStudyHero";
import MobileRefurbishmentIntro from "@/components/services/operations/MobileRefurbishmentIntro";
import PackagingOperationalSupportIntro from "@/components/services/operations/PackagingOperationalSupportIntro";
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
      <PackagingOperationalSupportIntro />

      <CtaBanner
        title="Want this run for your operation?"
        copy="The same model applies to logistics, production and QA floors. Tell us the function and the measures that matter."
        label="Discuss Your Operation"
      />
    </main>
  );
}
