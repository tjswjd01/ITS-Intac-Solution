import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Eyebrow, navyButtonClassName, outlineButtonClassName } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";
import { recruitingExpertise } from "@/content/industries";

/**
 * Section 02 on /industries: the roles ITS recruits for.
 *
 * Deliberately a summary — six labels with example positions and two CTAs.
 * The detailed version lives on /services/direct-hire, so nothing here should
 * grow into a second copy of that page.
 */
export default function RecruitingExpertise() {
  return (
    <section
      aria-labelledby="recruiting-expertise-heading"
      className="bg-its-cool py-12 md:py-16"
    >
      <div className="layout-container">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-9 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
            <div>
              <Eyebrow index={4} rule>
                {recruitingExpertise.eyebrow}
              </Eyebrow>
              <h2
                id="recruiting-expertise-heading"
                className="mt-4 max-w-[680px] text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-its-navy"
              >
                {recruitingExpertise.title}
              </h2>
            </div>
            <p className="max-w-[420px] text-[15.5px] leading-[1.7] text-its-slate-ink">
              {recruitingExpertise.copy}
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recruitingExpertise.items.map((item, index) => (
              <li key={item.key}>
                <Reveal delay={index * 0.04} className="h-full">
                  <article className="flex h-full flex-col rounded-[20px] border border-its-line bg-white p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-its-accent-ink">
                      0{index + 1}
                    </p>
                    <h3 className="mt-2.5 text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-its-navy">
                      {item.label}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-its-slate-ink">
                      {item.examples}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href={recruitingExpertise.ctas[0].href} className={navyButtonClassName}>
              {recruitingExpertise.ctas[0].label}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href={recruitingExpertise.ctas[1].href} className={outlineButtonClassName}>
              {recruitingExpertise.ctas[1].label}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
