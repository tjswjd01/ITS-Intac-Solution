import type { Metadata } from "next";

import Header from "@/components/Header";
import IndustriesHero from "@/components/industries/IndustriesHero";
import FeaturedCaseStudies from "@/components/industries/FeaturedCaseStudies";
import IndustriesModels from "@/components/industries/IndustriesModels";
import OperationalExpertise from "@/components/industries/OperationalExpertise";
import RecruitingExpertise from "@/components/industries/RecruitingExpertise";
import WorkEnvironments from "@/components/industries/WorkEnvironments";
import { CtaBanner } from "@/components/site/primitives";
import { industriesClosing } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries | Where People, Process, and Technology Meet.",
  description:
    "ITS supports technology, manufacturing, logistics and corporate business environments through specialized recruiting, workforce management and hands-on refurbishment operations expertise.",
  alternates: { canonical: "/industries" },
};

// Nov 2026: rebuilt on the owner's mockup brief. The order is the four
// industry areas, the cases that are actually published, the operation ITS
// runs itself, the functions it recruits for, and which engagement model
// carries what. Wording lives in src/content/industries.ts.
//
// The mockup's palette, stats band and invented case cards are not here:
// the page keeps the ITS navy and cool greys, states no figure, and reads
// its case cards from the case-study index, so a card cannot exist without
// a published case behind it.
//
// Three things went rather than being restyled: the "One Operating Model"
// hero line and the "Same Model Everywhere" band, because ITS runs three
// different models and who carries what follows the contract; and the
// capability marquee, which repeated the same words without adding a fact.
export default function IndustriesPage() {
  return (
    <main className="page-shell bg-white">
      <Header />

      <IndustriesHero />
      <WorkEnvironments />
      <FeaturedCaseStudies />
      <OperationalExpertise />
      <RecruitingExpertise />
      <IndustriesModels />

      <CtaBanner
        title={industriesClosing.title}
        copy={industriesClosing.copy}
        label={industriesClosing.label}
      />
    </main>
  );
}
