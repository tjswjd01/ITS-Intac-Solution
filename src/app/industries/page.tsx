import type { Metadata } from "next";

import Header from "@/components/Header";
import CapabilityMarquee from "@/components/industries/CapabilityMarquee";
import IndustriesBand from "@/components/industries/IndustriesBand";
import IndustriesHero from "@/components/industries/IndustriesHero";
import IndustryCards from "@/components/industries/IndustryCards";
import RecruitingExpertise from "@/components/industries/RecruitingExpertise";
import { CtaBanner } from "@/components/site/primitives";
import { industriesClosing } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries | Workforce and Operational Support Across Four Areas",
  description:
    "ITS supports technology and electronics, manufacturing and industrial, logistics and supply chain, and corporate and business services organizations across the United States, and recruits across technical, operational, corporate and leadership roles.",
  alternates: { canonical: "/industries" },
};

// Nov 2026: rebuilt on the owner's reference layout — split hero with a count
// callout, then two sections kept apart on purpose: 01 the environments ITS
// works in, 02 the roles it recruits for. Then a scrolling capability row and
// a dark closing band. Wording lives in src/content/industries.ts.
export default function IndustriesPage() {
  return (
    <main className="page-shell bg-white">
      <Header />

      <IndustriesHero />
      <IndustryCards />
      <RecruitingExpertise />
      <CapabilityMarquee />
      <IndustriesBand />

      <CtaBanner
        title={industriesClosing.title}
        copy={industriesClosing.copy}
        label={industriesClosing.label}
      />
    </main>
  );
}
