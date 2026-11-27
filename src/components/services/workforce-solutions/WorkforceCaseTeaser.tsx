import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Eyebrow } from "@/components/site/primitives";

import { caseTeaser } from "@/content/workforceSolutions";

/**
 * 06 — the warehouse case as proof.
 *
 * Restrained: one teaser and a link, not a second closing banner. The
 * refurbishment case stays on the Managed Operations side; the case linked
 * from here is the warehouse workforce account.
 */
export default function WorkforceCaseTeaser() {
  return (
    <section aria-labelledby="workforce-case-heading" className="bg-its-offwhite py-14 md:py-18">
      <div className="layout-container">
        <div className="rounded-[28px] border border-its-line bg-white p-7 sm:p-10">
          <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end lg:gap-14">
            <div>
              <Eyebrow rule index={6}>
                {caseTeaser.eyebrow}
              </Eyebrow>
              <h2
                id="workforce-case-heading"
                className="mt-5 max-w-[560px] text-[clamp(1.6rem,2.7vw,2.2rem)] font-semibold leading-[1.14] tracking-[-0.035em] text-its-navy"
              >
                {caseTeaser.title}
              </h2>
              <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-its-accent-ink">
                {caseTeaser.cardTitle}
              </p>
            </div>
            <p className="max-w-[460px] text-[15.5px] leading-[1.75] text-its-slate-ink">
              {caseTeaser.copy}
            </p>
          </div>

          <div className="mt-8">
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
