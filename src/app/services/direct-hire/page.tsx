import type { Metadata } from "next";

import DirectHireCtaLight from "@/components/direct-hire/light/DirectHireCtaLight";
import DirectHireHeroLight from "@/components/direct-hire/light/DirectHireHeroLight";
import ProcessTimeline from "@/components/direct-hire/light/ProcessTimeline";
import WhoWePlace from "@/components/direct-hire/light/WhoWePlace";
import WhyItsLight from "@/components/direct-hire/light/WhyItsLight";
import Header from "@/components/Header";
import ScopeSplit from "@/components/site/ScopeSplit";
import ScopeTable from "@/components/site/ScopeTable";

export const metadata: Metadata = {
  title: "Direct Hire | We Run the Search, You Employ the Hire",
  description:
    "Executive, professional, technical and Korean–English bilingual recruiting. ITS sources, screens and presents; your company employs the person you select.",
  alternates: { canonical: "/services/direct-hire" },
};

// V3 (Nov 2026): light, consulting-style layout. Wording lives in
// `src/content/directHire.ts` (the *V3 blocks). Surfaces alternate
// off-white / white so no two neighbors share a background. The earlier dark
// components remain in `src/components/direct-hire/` for reference.
export default function DirectHirePage() {
  return (
    <main className="page-shell bg-its-offwhite">
      <Header />
      <DirectHireHeroLight />

      <ScopeSplit
        modelKey="direct-hire"
        index={1}
        eyebrow="What We Take On"
        title="We Run the Search. You Employ the Hire."
        copy="Direct Hire is the narrowest of the three engagements: ITS carries the search and stops at the offer. Everything after the start date stays with your team."
      />

      <WhoWePlace />
      <ProcessTimeline />
      <ScopeTable className="bg-its-offwhite py-16 md:py-24" index={4} />
      <WhyItsLight />
      <DirectHireCtaLight />
    </main>
  );
}
