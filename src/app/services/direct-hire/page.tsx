import type { Metadata } from "next";

import DirectHireCtaLight from "@/components/direct-hire/light/DirectHireCtaLight";
import DirectHireHeroLight from "@/components/direct-hire/light/DirectHireHeroLight";
import DirectHireModelDifference from "@/components/direct-hire/light/DirectHireModelDifference";
import DirectHireSearchSupport from "@/components/direct-hire/light/DirectHireSearchSupport";
import ProcessTimeline from "@/components/direct-hire/light/ProcessTimeline";
import WhoWePlace from "@/components/direct-hire/light/WhoWePlace";
import WhyItsLight from "@/components/direct-hire/light/WhyItsLight";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Direct Placement | The Right Talent. Carefully Selected.",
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

      <DirectHireSearchSupport />

      <WhoWePlace />
      <ProcessTimeline />
      <DirectHireModelDifference />
      <WhyItsLight />
      <DirectHireCtaLight />
    </main>
  );
}
