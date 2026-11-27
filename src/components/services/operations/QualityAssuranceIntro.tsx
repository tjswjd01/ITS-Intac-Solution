"use client";

import {
  BarChart3,
  ClipboardCheck,
  Eye,
  FileSearch,
  Radio,
  ShieldCheck,
} from "lucide-react";

import ServiceIntroSection from "./ServiceIntroSection";

export default function QualityAssuranceIntro() {
  return (
    <ServiceIntroSection
      eyebrow="Quality Assurance"
      heading="Quality Control at Every Critical Checkpoint."
      description="ITS incorporates inspection and validation throughout the refurbishment workflow, from initial device assessment to final release, using defined procedures and customer requirements."
      capabilityPills={[
        "Functional Testing",
        "RF Validation",
        "Cosmetic Inspection",
        "Final QC",
      ]}
      keyAdvantages={[
        { title: "Initial Inspection & Grading — steps 01–02", icon: FileSearch },
        { title: "Diagnostic & RF Testing — step 03", icon: Radio },
        { title: "In-Process Quality Control — steps 05–08", icon: ClipboardCheck },
        { title: "Final QA & Validation — steps 09–11", icon: ShieldCheck },
        { title: "Sampling Inspection at Final QA", icon: Eye },
        { title: "Defect Tracking & Corrective Action", icon: BarChart3 },
      ]}
      withTopDivider
    />
  );
}
