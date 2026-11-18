import type { Metadata } from "next";

import Header from "@/components/Header";
import CapabilityMarquee from "@/components/industries/CapabilityMarquee";
import IndustriesBand from "@/components/industries/IndustriesBand";
import IndustriesHero from "@/components/industries/IndustriesHero";
import IndustryCards from "@/components/industries/IndustryCards";
import { CtaBanner } from "@/components/site/primitives";
import { industriesClosing } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries | One Operating Model, Four Kinds of Floor",
  description:
    "ITS supports electronics and IT, logistics and supply chain, manufacturing and refurbishment, and automation and engineering operations across the United States.",
  alternates: { canonical: "/industries" },
};

// Nov 2026: rebuilt on the owner's reference layout — split hero with a
// count callout, numbered cards with one accent card, a scrolling capability
// row, and a dark closing band. Wording lives in src/content/industries.ts.
export default function IndustriesPage() {
  return (
    <main className="page-shell bg-white">
      <Header />

      <IndustriesHero />
      <IndustryCards />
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
