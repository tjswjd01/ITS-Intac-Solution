import type { Metadata } from "next";

import DirectHireCtaLight from "@/components/direct-hire/light/DirectHireCtaLight";
import DirectHireHeroLight from "@/components/direct-hire/light/DirectHireHeroLight";
import DirectHireModelDifference from "@/components/direct-hire/light/DirectHireModelDifference";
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

// Light, consulting-style layout. Wording lives in
// `src/content/directHire.ts`. Surfaces alternate off-white / white so no
// two neighbours share a background. The earlier dark components remain in
// `src/components/direct-hire/` for reference.
//
// Nov 2026: rebuilt below the hero on the owner's revision. "The Search,
// Handled" went because it repeated the process; Who We Place became Who We
// Recruit, organised by function rather than by engagement model; the
// hiring-model section is now one comparison with Staffing; and the four R
// words became four concrete reasons. Each point is made once.
export default function DirectHirePage() {
  return (
    <main className="page-shell bg-its-offwhite">
      <Header />
      <DirectHireHeroLight />

      <WhoWePlace />
      <ProcessTimeline />
      <DirectHireModelDifference />
      <WhyItsLight />
      <DirectHireCtaLight />
    </main>
  );
}
