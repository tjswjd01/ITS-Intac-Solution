import type { Metadata } from "next";

import Header from "@/components/Header";
import ServicesHero2 from "@/components/services/ServicesHero2";
import ServicesMosaic from "@/components/services/ServicesMosaic";
import ServicesIntegratedContact from "@/components/services/ServicesIntegratedContact";
import ScopeTable from "@/components/site/ScopeTable";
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
      <ServicesMosaic />
      <ScopeTable className="bg-its-offwhite py-12 md:py-16" index={2} />
      <ServicesIntegratedContact deliveryReady={isDeliveryConfigured()} />
    </main>
  );
}
