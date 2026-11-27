import type { Metadata } from "next";

import Header from "@/components/Header";
import CaseStudyCards from "@/components/case-studies/CaseStudyCards";
import { CtaBanner, PageHero } from "@/components/site/primitives";

import { caseStudiesIndex } from "@/content/caseStudies";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Three accounts of how ITS works: a mobile-device refurbishment line managed end to end, a warehouse workforce held to its shift, and NEMO, the system behind both.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <main className="page-shell">
      <Header />

      <PageHero
        eyebrow={caseStudiesIndex.eyebrow}
        title={caseStudiesIndex.title}
        copy={caseStudiesIndex.copy}
      />
      <CaseStudyCards />

      <CtaBanner
        title="Have an operation like one of these?"
        copy="Tell us the function, the workforce and the measures that matter. We will set out what ITS would take on."
        label="Get in Touch"
      />
    </main>
  );
}
