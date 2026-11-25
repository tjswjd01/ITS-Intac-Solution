import { ArrowRight, ClipboardList, Gauge, Users, Wrench } from "lucide-react";

import { SectionTitle } from "@/components/site/primitives";
import HomeReveal from "./HomeReveal";
import NumberedSectionEyebrow from "./NumberedSectionEyebrow";

const steps = [
  { title: "Understand the Operation", Icon: ClipboardList },
  { title: "Build the Workforce", Icon: Users },
  { title: "Run with Technical Expertise", Icon: Wrench },
  { title: "Improve Quality & Performance", Icon: Gauge },
];

export default function HomeOperationsFlow() {
  return (
    <section aria-labelledby="operations-flow-heading" className="bg-white py-16 md:py-20">
      <div className="layout-container">
        <HomeReveal className="mx-auto max-w-[720px] text-center">
          <NumberedSectionEyebrow number="06" label="How We Work" />
          <SectionTitle className="mt-3 text-[clamp(1.7rem,2.8vw,2.45rem)]">
            <span id="operations-flow-heading">From Setup to Daily Execution</span>
          </SectionTitle>
          <p className="mx-auto mt-4 max-w-[600px] text-[16px] leading-[1.7] text-its-slate-ink">
            One coordinated operating model connects workforce planning, technical delivery, and continuous quality improvement.
          </p>
        </HomeReveal>

        <ol className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, Icon }, index) => (
            <li key={title} className="relative">
              <HomeReveal delay={index * 0.09} className="h-full">
                <div className="flex h-full min-h-[150px] flex-col items-center justify-center rounded-[20px] border border-its-line bg-its-cool px-5 py-6 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#60778F] ring-1 ring-inset ring-its-line">
                    <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
                  </span>
                  <span className="mt-4 max-w-[190px] text-[15px] font-semibold leading-[1.35] text-its-navy">
                    {title}
                  </span>
                </div>
              </HomeReveal>
              {index < steps.length - 1 ? (
                <ArrowRight
                  className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-white p-0.5 text-its-slate lg:block"
                  aria-hidden
                />
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
