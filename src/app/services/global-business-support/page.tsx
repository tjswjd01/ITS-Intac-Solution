import type { Metadata } from "next";

import Header from "@/components/Header";
import GlobalBusinessCTA from "@/components/services/global-business-support/GlobalBusinessCTA";
import GlobalBusinessIntro from "@/components/services/global-business-support/GlobalBusinessIntro";
import GlobalBusinessProcess from "@/components/services/global-business-support/GlobalBusinessProcess";
import GlobalBusinessServices from "@/components/services/global-business-support/GlobalBusinessServices";
import GlobalBusinessSupportHero from "@/components/services/global-business-support/GlobalBusinessSupportHero";
import GlobalBusinessTrustSection from "@/components/services/global-business-support/GlobalBusinessTrustSection";
import WhyChooseITSGlobal from "@/components/services/global-business-support/WhyChooseITSGlobal";

export const metadata: Metadata = {
  title: "U.S. Market Entry | Build Your U.S. Workforce. Establish Your Operations.",
  description:
    "ITS is headquartered in Plano, Texas and runs workforce and site operations here daily. Korean and global companies entering the U.S. get that expertise and an existing bilingual talent pool from day one.",
  alternates: { canonical: "/services/global-business-support" },
};

export default function GlobalBusinessSupportPage() {
  return (
    <main className="page-shell bg-white">
      <Header />

      <GlobalBusinessSupportHero />
      <GlobalBusinessIntro />
      <GlobalBusinessServices />
      <WhyChooseITSGlobal />
      <GlobalBusinessProcess />
      <GlobalBusinessTrustSection />
      <GlobalBusinessCTA />
    </main>
  );
}
