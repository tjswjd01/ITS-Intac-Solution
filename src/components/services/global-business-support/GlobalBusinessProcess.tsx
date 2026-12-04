import GlobalSectionHeader from "@/components/services/global-business-support/GlobalSectionHeader";
import { GBS_BODY, GBS_HEADING } from "@/components/services/global-business-support/globalBusinessTheme";
import Reveal from "@/components/site/Reveal";

import { process } from "@/content/globalBusinessSupport";

/**
 * 05 — how an engagement starts.
 *
 * Short and operational: this is working with ITS, where section 02 was the
 * client's own expansion. Four steps on one rule, no cards.
 */
export default function GlobalBusinessProcess() {
  return (
    <section
      id="global-business-process"
      className="border-t border-black/[0.06] bg-white py-12 md:py-16"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <GlobalSectionHeader
          eyebrow={process.eyebrow}
          title={process.title}
          description={process.copy}
        />

        <ol className="relative mt-11 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-[6px] hidden h-px bg-its-line lg:block"
          />

          {process.steps.map((step, index) => (
            <li key={step.key} className="relative">
              <Reveal delay={index * 0.05}>
                <span
                  aria-hidden
                  className="mb-6 hidden h-3 w-3 rounded-full bg-its-accent ring-4 ring-white lg:block"
                />
                <p className="font-mono text-[12px] font-semibold tracking-[0.14em] text-its-accent-ink">
                  {step.step}
                </p>
                <h3
                  className="mt-2.5 text-[18px] font-semibold leading-[1.25] tracking-[-0.03em]"
                  style={{ color: GBS_HEADING }}
                >
                  {step.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.7]" style={{ color: GBS_BODY }}>
                  {step.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
