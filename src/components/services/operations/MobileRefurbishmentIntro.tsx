"use client";

import { motion } from "framer-motion";
import {
  Bot,
  GaugeCircle,
  Layers3,
  Radio,
  ShieldCheck,
  Users,
} from "lucide-react";

const keyAdvantages = [
  {
    title: "Workforce & Onsite Management",
    description:
      "Technical workforce staffing, employment administration, shift coordination, and onsite supervision.",
    icon: Users,
  },
  {
    title: "Advanced Diagnostics & Repair",
    description:
      "Device diagnostics, RF validation, functional testing, and 3-level repair capability.",
    icon: Radio,
  },
  {
    title: "Standardized Production Workflow",
    description:
      "Defined procedures from intake and grading through repair, QA, packing, and shipping.",
    icon: Layers3,
  },
  {
    title: "Quality & Traceability",
    description:
      "Inspection checkpoints, validation records, defect monitoring, and corrective-action processes.",
    icon: ShieldCheck,
  },
  {
    title: "Equipment & Automation",
    description:
      "Applicable testing systems, automated screw machines, specialized equipment, and AMR material movement where deployed.",
    icon: Bot,
  },
  {
    title: "Performance Management",
    description:
      "Monitoring and reporting against customer-defined quality, productivity, and turnaround requirements.",
    icon: GaugeCircle,
  },
] as const;

const capabilityPills = [
  "3-Level Repair",
  "RF Testing",
  "AMR Automation",
] as const;

export default function MobileRefurbishmentIntro() {
  return (
    <section className="section-shell bg-[#F5F6F8]">
      <div className="layout-container">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-16">
          {/* LEFT: Key Advantages Timeline */}
          <div className="relative mx-auto w-full max-w-[340px] lg:mx-0">
            <div className="overflow-hidden rounded-[20px] border border-black/[0.08] bg-white shadow-[0_10px_32px_rgba(15,23,42,0.06)]">
              <div className="relative border-b border-black/[0.08] bg-[#FAFCFF] px-4 py-3">
                <div
                  className="absolute inset-y-0 left-0 w-1 bg-[#13243F]"
                  aria-hidden
                />
                <p className="pl-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-its-accent-ink">
                  Key Advantages
                </p>
              </div>

              <div className="relative h-[400px] overflow-hidden">
                <div
                  className="pointer-events-none absolute bottom-6 left-[22px] top-6 z-0 w-px bg-gradient-to-b from-transparent via-[#13243F]/25 to-transparent"
                  aria-hidden
                />

                <div
                  className="pointer-events-none absolute inset-x-3 top-1/2 z-[15] h-[72px] -translate-y-1/2 rounded-xl bg-[#13243F]/[0.05] ring-1 ring-[#13243F]/10"
                  aria-hidden
                />

                <motion.div
                  className="absolute left-0 top-0 z-10 flex w-full flex-col"
                  animate={{ y: ["0%", "-50%"] }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 20,
                    ease: "linear",
                  }}
                >
                  {[...keyAdvantages, ...keyAdvantages].map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={`${item.title}-${index}`}
                        className="flex items-start gap-3 px-4 py-3"
                      >
                        <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#13243F]/25 bg-[#EDF1F5] text-[#13243F] shadow-[0_0_0_3px_#ffffff]">
                          <Icon className="h-4 w-4" strokeWidth={2} aria-hidden />
                        </div>

                        <div className="min-w-0 pt-0.5">
                          <h3 className="text-[13px] font-semibold tracking-[-0.02em] text-[#13243F]">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-[11px] leading-[1.45] text-[#566173]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>

                <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-14 bg-gradient-to-b from-white via-white/90 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-white via-white/90 to-transparent" />
              </div>
            </div>
          </div>

          {/* RIGHT: Intro Text */}
          <div>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-its-accent-ink">
              <span className="h-2 w-2 rounded-full bg-its-accent" aria-hidden />
              Operational Scope
            </p>

            <h2 className="mt-5 max-w-[720px] text-[clamp(32px,3.2vw,52px)] font-medium leading-[1.05] tracking-[-0.04em] text-[#13243F]">
              One Defined Operation. Managed Across Every Function.
            </h2>

            <p className="mt-6 max-w-[680px] text-[17px] leading-[1.75] text-[#566173]">
              ITS coordinates the people, processes, equipment, quality
              controls, and reporting required to execute the refurbishment
              workflow within the agreed operating scope.
            </p>

            <p className="mt-4 max-w-[680px] text-[17px] leading-[1.75] text-[#566173]">
              Workforce scaling is part of that scope rather than a separate
              service: the staffing plan follows the volume the operation is
              contracted to run.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {capabilityPills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex h-10 items-center rounded-full bg-[#13243F] px-4 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#083066] md:text-[14px]"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}