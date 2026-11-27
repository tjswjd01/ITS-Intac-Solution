import { Eyebrow } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";
import { approach } from "@/content/managedOperations";

/**
 * 03 — how the function is run, stage by stage.
 *
 * On navy, so the page alternates light and dark instead of running five
 * light sections in a row. The four stages sit on one rule that reads left
 * to right; below them, the KPI note keeps the measures where they belong —
 * in the contract, not on this page.
 */
export default function OperationsApproach() {
  return (
    <section
      aria-labelledby="operations-approach-heading"
      className="relative overflow-hidden bg-its-navy py-14 md:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_82%_0%,rgba(43,95,180,0.26),transparent_58%)]"
      />

      <div className="layout-container relative">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow onDark rule index={3}>
              {approach.eyebrow}
            </Eyebrow>
            <h2
              id="operations-approach-heading"
              className="mt-5 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-white"
            >
              {approach.title}
            </h2>
          </div>
          <p className="max-w-[520px] text-[16px] leading-[1.75] text-[#B9C6D8] lg:border-l lg:border-white/15 lg:pl-8">
            {approach.copy}
          </p>
        </div>

        <ol className="relative mt-12 grid gap-8 md:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
          {/* The rule the four stages sit on. */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-[6px] hidden h-px bg-white/15 lg:block"
          />

          {approach.stages.map((stage, index) => (
            <li key={stage.key} className="relative">
              <Reveal delay={index * 0.06}>
                <span
                  aria-hidden
                  className="mb-6 hidden h-3 w-3 rounded-full bg-[#9CBDF0] ring-4 ring-its-navy lg:block"
                />
                <p className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#9CBDF0]">
                  {stage.step}
                </p>
                <h3 className="mt-2.5 text-[19px] font-semibold leading-[1.25] tracking-[-0.025em] text-white">
                  {stage.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#B9C6D8]">{stage.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-[22px] border border-white/[0.14] bg-white/[0.05] p-6 md:mt-14 md:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9CBDF0]">
            {approach.kpi.title}
          </p>
          <p className="mt-3 max-w-[900px] text-[15px] leading-[1.75] text-[#CBD8E8]">
            {approach.kpi.copy}
          </p>
        </div>
      </div>
    </section>
  );
}
