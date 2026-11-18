import type { Metadata } from "next";
import Header from "../../components/Header";
import ServicesHero2 from "@/components/services/ServicesHero2";
import ServicesOverviewCards from "@/components/services/ServicesOverviewCards";
import FieldOperationsGallery from "@/components/services/FieldOperationsGallery";
import HomeNemo from "@/components/home/HomeNemo";
import ServicesCTA from "@/components/services/ServicesCTA";
import ScopeTable from "@/components/site/ScopeTable";

export const metadata: Metadata = {
  title: "Solutions | From One Hire to a Fully Managed Operation",
  description:
    "Five ITS solutions and one scope model: see exactly how much of your workforce and operation ITS takes on, from direct hire through staffing to fully managed operations.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main className="page-shell">
      <Header />
      <ServicesHero2 />
      <ServicesOverviewCards />
      <ScopeTable className="bg-its-offwhite py-16 md:py-24" index={2} />
      <FieldOperationsGallery />
      <HomeNemo />
      <ServicesCTA />
    </main>
  );
}
