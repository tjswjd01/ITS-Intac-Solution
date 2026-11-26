import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Eyebrow, lightButtonClassName } from "@/components/site/primitives";
import { caseTeaser } from "@/content/managedOperations";

/** Points at the refurbishment case study. The detail lives there, so this
 *  page stays about the model rather than one client's line. */
export default function OperationsCaseTeaser() {
  return (
    <section aria-labelledby="case-teaser-heading" className="bg-white py-12 md:py-16">
      <div className="layout-container">
        <div className="grid gap-10 rounded-[28px] bg-its-navy px-7 py-10 sm:px-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:px-14 lg:py-14">
          <div>
            <Eyebrow onDark rule>
              {caseTeaser.eyebrow}
            </Eyebrow>
            <h2
              id="case-teaser-heading"
              className="mt-5 max-w-[520px] text-[clamp(1.8rem,3.2vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-white"
            >
              {caseTeaser.title}
            </h2>
            <p className="mt-4 max-w-[520px] text-[16.5px] leading-[1.7] text-[#CBD3DD]">
              {caseTeaser.copy}
            </p>
            <Link href={caseTeaser.cta.href} className={`${lightButtonClassName} mt-8`}>
              {caseTeaser.cta.label}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <ul className="space-y-3">
            {caseTeaser.points.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 text-[15px] font-medium text-white"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-its-accent text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
