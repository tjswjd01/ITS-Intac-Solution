import type { Metadata } from "next";

import Header from "@/components/Header";
import ServicesHero2 from "@/components/services/ServicesHero2";
import ServicesClosingCta from "@/components/services/ServicesClosingCta";
import ServicesIntro from "@/components/services/ServicesIntro";
import ServicesMosaic from "@/components/services/ServicesMosaic";
import ServicesIntegratedContact from "@/components/services/ServicesIntegratedContact";
import EngagementModels from "@/components/site/EngagementModels";
import { isDeliveryConfigured } from "@/lib/contact/delivery";

export const metadata: Metadata = {
  title: "Solutions | Five Solutions. One Integrated Partner.",
  description:
    "Explore Managed Operations, Staffing & Workforce Management, Direct Placement, U.S. Market Entry, and Automation Solutions from INTAC Solution.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main className="page-shell">
      <Header />
      <ServicesHero2 />
      <ServicesIntro />
      <ServicesMosaic />
      <EngagementModels className="bg-white py-12 md:py-16" index={2} />
      <ServicesIntegratedContact deliveryReady={isDeliveryConfigured()} />
      <ServicesClosingCta />
    </main>
  );
}
