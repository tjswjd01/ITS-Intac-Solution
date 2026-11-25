import type { Metadata } from "next";

import Header from "@/components/Header";
import ServicesHero2 from "@/components/services/ServicesHero2";
import ServicesCapabilities from "@/components/services/ServicesCapabilities";
import ServicesMosaic from "@/components/services/ServicesMosaic";
import ServicesIntegratedContact from "@/components/services/ServicesIntegratedContact";
import { isDeliveryConfigured } from "@/lib/contact/delivery";

export const metadata: Metadata = {
  title: "Solutions | From One Hire to a Fully Managed Operation",
  description:
    "Explore Managed Operations, Staffing & Workforce Solutions, Direct Hire, U.S. Market Entry, and Automation & Robotics from INTAC Solution.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main className="page-shell">
      <Header />
      <ServicesHero2 />
      <ServicesCapabilities />
      <ServicesMosaic />
      <ServicesIntegratedContact deliveryReady={isDeliveryConfigured()} />
    </main>
  );
}
