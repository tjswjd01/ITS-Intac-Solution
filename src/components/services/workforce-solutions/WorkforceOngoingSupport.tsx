import { Eyebrow } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";

import { ongoing } from "@/content/workforceSolutions";

/**
 * 04 — what happens after the start date.
 *
 * Navy, so the page alternates instead of running five light sections in a
 * row, and the four areas sit on one rule rather than becoming a second card
 * grid. The note under them keeps the line clear: the client still directs
 * the work.
 */
export default function WorkforceOngoingSupport() {
  return (
    <section
      aria-labelledby="ongoing-support-heading"
      className="relative overflow-hidden bg-its-navy py-14 md:py-18"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_82%_0%,rgba(43,95,180,0.26),transparent_58%)]"
      />

      <div className="layout-container relative">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow onDark rule index={4}>
              {ongoing.eyebrow}
            </Eyebrow>
            <h2
              id="ongoing-support-heading"
              className="mt-5 text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-white"
            >
              {ongoing.title}
            </h2>
          </div>
          <p className="max-w-[520px] text-[16px] leading-[1.75] text-[#B9C6D8] lg:border-l lg:border-white/15 lg:pl-8">
            {ongoing.copy}
          </p>
        </div>

        <ol className="relative mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-[6px] hidden h-px bg-white/15 lg:block"
          />

          {ongoing.items.map((item, index) => (
            <li key={item.key} className="relative">
              <Reveal delay={index * 0.06}>
                <span
                  aria-hidden
                  className="mb-6 hidden h-3 w-3 rounded-full bg-[#9CBDF0] ring-4 ring-its-navy lg:block"
                />
                <p className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#9CBDF0]">
                  {item.step}
                </p>
                <h3 className="mt-2.5 text-[18px] font-semibold leading-[1.25] tracking-[-0.025em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#B9C6D8]">{item.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <p className="mt-11 max-w-[900px] border-l-2 border-[#9CBDF0]/40 pl-4 text-[14px] leading-[1.75] text-[#CBD8E8]">
          {ongoing.note}
        </p>
      </div>
    </section>
  );
}
