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
      <HomeWhoWeAre />
      <HomeWhyIts />
      <HomeServiceGallery />
      <HomeCaseStudies />
      <HomeOurGoal />
      <HomeItsDifference />
      <HomeCompaniesSupport />
      <HowToGetStarted />
    </main>
  );
}
