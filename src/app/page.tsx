import type { Metadata } from "next";

import Header from "../components/Header";
import HomeHero from "../components/home/HomeHero";
import HomeProofStrip from "../components/home/HomeProofStrip";
import HomeServiceGallery from "../components/home/HomeServiceGallery";
import HomeItsDifference from "../components/home/HomeItsDifference";
import HomeCompaniesSupport from "../components/home/HomeCompaniesSupport";
import HowToGetStarted from "@/components/home/HowToGetStarted";
import HomeCaseStudies from "../components/home/HomeCaseStudies";
import HomeOurGoal from "../components/home/HomeOurGoal";
import HomeWhyIts from "../components/home/HomeWhyIts";
import HomeWhoWeAre from "../components/home/HomeWhoWeAre";

const title = "Total Workforce & Operations Management | INTAC Solution";
const description =
  "ITS integrates workforce management, repair technology, and total operations execution to support businesses across the United States.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "INTAC Solution",
    locale: "en_US",
    url: "https://www.intacsolution.com",
    title,
    description,
  },
};

export default function Home() {
  return (
    <main className="page-shell home-page bg-white">
      <Header />
      <HomeHero />
      <HomeProofStrip />

      {/* Sections ride as rounded cards on a cool ground. The sections that
          carry slide, stack and marquee effects stay full bleed between
          them, so the page alternates card group and full-width band. */}
      <div className="page-ground">
        <div className="overflow-hidden rounded-[26px]">
          <HomeWhoWeAre />
        </div>
        <div className="mt-[14px] overflow-hidden rounded-[26px]">
          <HomeWhyIts />
        </div>
      </div>

      <HomeServiceGallery />
      <HomeCaseStudies />

      <div className="page-ground">
        <div className="overflow-hidden rounded-[26px]">
          <HomeOurGoal />
        </div>
        <div className="mt-[14px] overflow-hidden rounded-[26px]">
          <HomeItsDifference />
        </div>
      </div>

      <HomeCompaniesSupport />

      <div className="page-ground">
        <div className="overflow-hidden rounded-[26px]">
          <HowToGetStarted />
        </div>
      </div>
    </main>
  );
}
