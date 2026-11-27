"use client";

import {
  CalendarCheck,
  ClipboardList,
  Clock,
  FileBarChart,
  UserRoundCog,
  UserSearch,
  Users,
  Warehouse,
} from "lucide-react";

import ServiceIntroSection from "@/components/services/operations/ServiceIntroSection";

import { warehouseOperations } from "@/content/caseStudies";

/**
 * The two intro bands of the warehouse case, in the same component the other
 * case-study sections use. Client-side because the advantage list passes
 * icon components.
 */
export default function WarehouseIntroSections() {
  return (
    <>
      <ServiceIntroSection
        eyebrow={warehouseOperations.scope.eyebrow}
        heading={warehouseOperations.scope.title}
        description={warehouseOperations.scope.copy}
        capabilityPills={[
          "Recruiting & Deployment",
          "Employment & Payroll",
          "Attendance & Coverage",
          "Onsite Management",
        ]}
        keyAdvantages={[
          { title: "Recruiting & Deployment", icon: UserSearch },
          { title: "Employment & Payroll Administration", icon: Users },
          { title: "Attendance & Shift Coverage", icon: CalendarCheck },
          { title: "Replacement Staffing", icon: UserRoundCog },
          { title: "Onsite Management", icon: Warehouse },
          { title: "Workforce Reporting", icon: FileBarChart },
        ]}
      />

      <ServiceIntroSection
        eyebrow={warehouseOperations.practices.eyebrow}
        heading={warehouseOperations.practices.title}
        description={warehouseOperations.practices.copy}
        background="white"
        withTopDivider
        capabilityPills={[
          "Standby Pool",
          "24–48 hr Replacement",
          "Onsite Manager",
          "Shared Reporting",
        ]}
        keyAdvantages={[
          { title: "A standby pool, not a job posting", icon: Users },
          { title: "A defined response window", icon: Clock },
          { title: "A manager who is already there", icon: Warehouse },
          { title: "Reporting both sides can see", icon: ClipboardList },
        ]}
      />
    </>
  );
}
