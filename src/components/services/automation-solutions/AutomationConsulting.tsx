import Link from "next/link";
import { ArrowRight, ClipboardList, Hammer, LifeBuoy, Ruler, type LucideIcon } from "lucide-react";

import Reveal from "@/components/site/Reveal";
import { Eyebrow, SectionTitle, lightButtonClassName } from "@/components/site/primitives";

import { automationConsulting } from "./automationContent";

const icons: Record<(typeof automationConsulting.steps)[number]["key"], LucideIcon> = {
  assess: ClipboardList,
  specify: Ruler,
  build: Hammer,
  support: LifeBuoy,
};

/** Custom equipment consulting: the engineering offer, on a navy block so it
 *  reads as a distinct service rather than more capability copy. */
export default function AutomationConsulting() {
  return (
    <section aria-labelledby="consulting-heading" className="bg-its-offwhite py-12 md:py-16">
      <div className="layout-container">
        <div className="rounded-[28px] bg-its-navy px-7 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
            <div>
              <Eyebrow onDark rule index={4}>
                {automationConsulting.label}
              </Eyebrow>
              <SectionTitle className="mt-5 text-[clamp(1.8rem,3.2vw,2.5rem)] text-white">
                <span id="consulting-heading">{automationConsulting.title}</span>
              </SectionTitle>
            </div>
            <p className="max-w-[460px] text-[16.5px] leading-[1.7] text-[#CBD3DD] lg:border-l lg:border-white/15 lg:pl-8">
              {automationConsulting.intro}
            </p>
          </div>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {automationConsulting.steps.map((step, index) => {
              const Icon = icons[step.key];
              return (
                <li key={step.key}>
                  <Reveal delay={index * 0.05} className="h-full">
                    <div className="flex h-full flex-col rounded-[20px] border border-white/10 bg-white/[0.05] p-6">
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-[11px] bg-white/10 text-[#9CBDF0]">
                          <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                        </span>
                        <span className="text-[12px] font-semibold tabular-nums text-white/40">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.02em] text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.65] text-[#B4C0CE]">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[520px] text-[14px] leading-[1.6] text-white/55">
              {automationConsulting.note}
            </p>
            <Link href={automationConsulting.cta.href} className={`${lightButtonClassName} shrink-0`}>
              {automationConsulting.cta.label}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
