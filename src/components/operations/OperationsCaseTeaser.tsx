import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Eyebrow } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";
import { caseTeaser } from "@/content/managedOperations";

/**
 * 05 — the refurbishment operation as evidence.
 *
 * Three themes, not three results. Any volume, rate or KPI attainment would
 * need project records behind it, so the themes describe what the engagement
 * covers and the case study itself carries the detail.
 *
 * Light, because the closing CTA below it is a navy card: two navy cards in
 * a row made the end of the page read as one repeated motif.
 */
export default function OperationsCaseTeaser() {
  return (
    <section aria-labelledby="case-teaser-heading" className="bg-its-offwhite py-14 md:py-20">
      <div className="layout-container">
        <div className="overflow-hidden rounded-[28px] border border-its-line bg-white p-7 shadow-[0_18px_50px_rgba(20,36,61,0.07)] sm:p-10 md:p-12">
          <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.78fr)] lg:items-end lg:gap-14">
            <div>
              <Eyebrow rule index={5}>
                {caseTeaser.eyebrow}
              </Eyebrow>
              <h2
                id="case-teaser-heading"
                className="mt-5 max-w-[620px] text-[clamp(1.7rem,2.9vw,2.4rem)] font-semibold leading-[1.14] tracking-[-0.035em] text-its-navy"
              >
                {caseTeaser.sectionTitle}
              </h2>
              <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-its-accent-ink">
                {caseTeaser.title}
              </p>
            </div>
            <p className="max-w-[460px] text-[15.5px] leading-[1.75] text-its-slate-ink">
              {caseTeaser.copy}
            </p>
          </div>

          <ul className="mt-10 grid gap-5 border-t border-its-line pt-8 md:grid-cols-3 md:gap-8">
            {caseTeaser.themes.map((theme, index) => (
              <li key={theme.key}>
                <Reveal delay={index * 0.06}>
                  <p className="font-mono text-[12px] font-semibold tracking-[0.14em] text-its-dusty">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2.5 text-[17.5px] font-semibold leading-[1.25] tracking-[-0.025em] text-its-navy">
                    {theme.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-its-slate-ink">
                    {theme.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <Link
              href={caseTeaser.cta.href}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-its-navy px-7 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#1C3257] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-navy"
            >
              {caseTeaser.cta.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
