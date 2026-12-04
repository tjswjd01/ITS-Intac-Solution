import type { Metadata } from "next";

import Header from "@/components/Header";
import GlobalBusinessCTA from "@/components/services/global-business-support/GlobalBusinessCTA";
import GlobalBusinessIntro from "@/components/services/global-business-support/GlobalBusinessIntro";
import ExpansionStages from "@/components/services/global-business-support/ExpansionStages";
import GlobalBusinessProcess from "@/components/services/global-business-support/GlobalBusinessProcess";
import MarketInsights from "@/components/services/global-business-support/MarketInsights";
import GlobalBusinessServices from "@/components/services/global-business-support/GlobalBusinessServices";
import GlobalBusinessSupportHero from "@/components/services/global-business-support/GlobalBusinessSupportHero";
import WhyChooseITSGlobal from "@/components/services/global-business-support/WhyChooseITSGlobal";

export const metadata: Metadata = {
  title: "U.S. Market Entry | Build Your U.S. Workforce. Establish Your Operations.",
  description:
    "ITS is headquartered in Plano, Texas and runs workforce and site operations here daily. Korean and global companies entering the U.S. get that expertise and an existing bilingual talent pool from day one.",
  alternates: { canonical: "/services/global-business-support" },
};

/**
 * Nov 2026: rebuilt on the owner's consolidated revision. The order is what
 * ITS supports, the client's own stages, the practical market information,
 * why ITS, and how an engagement starts.
 *
 * The "Trusted by" band is gone: its three figures — 20+ years, 1,000+
 * workers deployed, 10+ states supported — had nothing behind them, and the
 * revision rules them out by name.
 */
export default function GlobalBusinessSupportPage() {
  return (
    <main className="page-shell bg-white">
      <Header />

      <GlobalBusinessSupportHero />
      <GlobalBusinessIntro />

      <GlobalBusinessServices />
      <ExpansionStages />
      <MarketInsights />
      <WhyChooseITSGlobal />
      <GlobalBusinessProcess />

      <GlobalBusinessCTA />
    </main>
  );
}
