"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Layers3,
  LayoutDashboard,
  PackageCheck,
  Radio,
  Users,
} from "lucide-react";

const keyAdvantages = [
  {
    title: "Flexible Workforce Scaling",
    description:
      "Rapid workforce expansion and adjustment based on volume fluctuations.",
    icon: Users,
  },
  {
    title: "Advanced RF Testing",
    description:
      "Comprehensive device validation including function, signal, and performance testing.",
    icon: Radio,
  },
  {
    title: "3-Level Repair Capability",
    description:
      "Component-level diagnostics and restoration performed by experienced technicians.",
    icon: Layers3,
  },
  {
    title: "NEMO Workforce Platform",
    description:
      "Real-time visibility into productivity, attendance, and operational performance.",
    icon: LayoutDashboard,
  },
  {
    title: "Automation Ready Operations",
    description:
      "AMR integration and scalable workflow automation for higher efficiency.",
    icon: Bot,
  },
  {
    title: "End-to-End Fulfillment",
    description:
      "From receiving and refurbishment through packaging and outbound logistics.",
    icon: PackageCheck,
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
              Mobile Refurbishment
            </p>

            <h2 className="mt-5 max-w-[720px] text-[clamp(32px,3.2vw,52px)] font-medium leading-[1.05] tracking-[-0.04em] text-[#13243F]">
              Mobile Refurbishment Services
            </h2>

            <p className="mt-6 max-w-[680px] text-[17px] leading-[1.75] text-[#566173]">
              ITS delivers end-to-end refurbishment operations from receiving
              and grading through testing, repair, quality assurance, packing,
              and shipment.
            </p>

            <p className="mt-4 max-w-[680px] text-[17px] leading-[1.75] text-[#566173]">
              Advanced testing technology, standardized workflows, and workforce
              coordination help ensure consistent quality, operational
              efficiency, and scalable execution.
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