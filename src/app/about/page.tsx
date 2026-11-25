import type { Metadata } from "next";

import AboutCoreStrengths from "@/components/about/AboutCoreStrengths";
import AboutCta from "@/components/about/AboutCta";
import AboutHero from "@/components/about/AboutHero";
import AboutIndustries from "@/components/about/AboutIndustries";
import AboutProof from "@/components/about/AboutProof";
import HistorySection from "@/components/about/HistorySection";
import OurCommitment from "@/components/about/OurCommitment";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "About ITS: Workforce & Operations Partner",
  description:
    "Since 2015, ITS has combined workforce solutions, engineering expertise, and operational management to help businesses build, manage, and scale their U.S. operations.",
  alternates: { canonical: "/about" },
};

// The About composition uses a photographic hero, factual KPI strip, core
// strengths, company journey, commitment principles, and industries. The footer
// comes from the root layout.
export default function AboutPage() {
  return (
    <main className="page-shell">
      <Header />
      <AboutHero />
      <AboutProof />
      <AboutCoreStrengths />
      <HistorySection />
      <OurCommitment />
      <AboutIndustries />
      <AboutCta />
    </main>
  );
}
