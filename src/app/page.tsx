import type { Metadata } from "next";

import Header from "../components/Header";
import HomeCta from "../components/home/HomeCta";
import HomeHero from "../components/home/HomeHero";
import HomeIndustries from "../components/home/HomeIndustries";
import HomeInsights from "../components/home/HomeInsights";
import HomeNemo from "../components/home/HomeNemo";
import HomeProofStrip from "../components/home/HomeProofStrip";
import ScopeTable from "../components/site/ScopeTable";
import HomeSolutions from "../components/home/HomeSolutions";
import HomeWhyIts from "../components/home/HomeWhyIts";

const title = "Total Workforce & Operations Management | INTAC Solution";
const description =
  "You decide how much to hand over. ITS recruits, employs, supervises and runs the operation \u2014 from a single hire to a fully managed site in the United States.";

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
    <main className="page-shell bg-white">
      <Header />
      <HomeHero />
      <HomeSolutions />
      <ScopeTable className="bg-its-cool py-16 md:py-24" index={2} />
      <HomeProofStrip />
      <HomeWhyIts />
      <HomeIndustries />
      <HomeNemo />
      <HomeInsights />
      <HomeCta />
    </main>
  );
}
