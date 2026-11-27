"use client";

import {
  BadgeCheck,
  CalendarCheck,
  ClipboardList,
  Eye,
  FileBarChart,
  MonitorCheck,
  UserRoundCog,
  Users,
} from "lucide-react";

import ServiceIntroSection from "@/components/services/operations/ServiceIntroSection";

import { nemoCase } from "@/content/caseStudies";

/** Why NEMO exists, and what it covers. */
export default function NemoIntroSections() {
  return (
    <>
      <ServiceIntroSection
        eyebrow={nemoCase.problem.eyebrow}
        heading={nemoCase.problem.title}
        description={nemoCase.problem.copy}
        capabilityPills={["One Record", "Live Attendance", "Tracked Issues", "Shared Visibility"]}
        keyAdvantages={[
          { title: "One record, two readers", icon: Eye },
          { title: "Attendance as it happens", icon: CalendarCheck },
          { title: "Issues that stay open until closed", icon: ClipboardList },
          { title: "Built for the sites ITS runs", icon: MonitorCheck },
        ]}
      />

      <ServiceIntroSection
        eyebrow={nemoCase.capabilities.eyebrow}
        heading={nemoCase.capabilities.title}
        description={nemoCase.capabilities.copy}
        background="white"
        withTopDivider
        capabilityPills={[
          "Attendance & Hours",
          "Staffing & Replacement",
          "Issue Tracking",
          "Workforce Reporting",
        ]}
        keyAdvantages={[
          { title: "Attendance & Working Hours", icon: CalendarCheck },
          { title: "Staffing & Replacement", icon: UserRoundCog },
          { title: "Employee & Site Issues", icon: ClipboardList },
          { title: "Benefits & Employee Records", icon: BadgeCheck },
          { title: "Operating Status", icon: Users },
          { title: "Workforce Reporting", icon: FileBarChart },
        ]}
      />
    </>
  );
}
