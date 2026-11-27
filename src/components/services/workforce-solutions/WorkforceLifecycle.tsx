import { Eyebrow, SectionTitle } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";

import { lifecycle } from "@/content/workforceSolutions";

/**
 * 01 — the employment lifecycle, as a numbered editorial list.
 *
 * Same pattern as the Managed Operations scope list: read in order, thin
 * rules, no icon per step. It replaces the old six-card "Workforce
 * Advantage" grid, which said the same thing in adjective form.
 */
export default function WorkforceLifecycle() {
  return (
    <section aria-labelledby="lifecycle-heading" className="bg-white py-14 md:py-18">
      <div className="layout-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow rule index={1}>
              {lifecycle.eyebrow}
            </Eyebrow>
            <SectionTitle className="mt-5 text-[clamp(1.7rem,3vw,2.4rem)]">
              <span id="lifecycle-heading">{lifecycle.title}</span>
            </SectionTitle>
            <p className="mt-5 max-w-[460px] text-[16px] leading-[1.75] text-its-slate-ink">
              {lifecycle.copy}
            </p>
          </div>

          <ol className="lg:pt-2">
            {lifecycle.steps.map((step, index) => (
              <li key={step.key}>
                <Reveal delay={index * 0.04}>
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-5 border-t border-its-line py-5 first:border-t-0 first:pt-0 sm:gap-8">
                    <span
                      aria-hidden
                      className="pt-0.5 font-mono text-[13px] font-semibold tabular-nums text-its-dusty"
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-its-navy md:text-[19px]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.7] text-its-slate-ink">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
