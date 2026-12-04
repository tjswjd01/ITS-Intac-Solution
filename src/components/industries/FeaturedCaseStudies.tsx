import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import NemoInterface from "@/components/services/operations/NemoInterface";
import { Eyebrow } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";
import { caseStudiesIndex } from "@/content/caseStudies";
import { caseFeature } from "@/content/industries";

/**
 * 02 — the cases that exist.
 *
 * Read from the case-study index, so this row can never show a case the
 * hub does not have. No placeholder slots: if a case is not published, it
 * is not here. No project location, client name or result is stated —
 * those belong to the case pages, and only where records back them.
 */
export default function FeaturedCaseStudies() {
  return (
    <section aria-labelledby="case-feature-heading" className="bg-its-offwhite py-12 md:py-16">
      <div className="layout-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow index={2} rule>
              {caseFeature.eyebrow}
            </Eyebrow>
            <h2
              id="case-feature-heading"
              className="mt-5 max-w-[560px] text-[clamp(1.8rem,3.2vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-its-navy"
            >
              {caseFeature.title}
            </h2>
            <p className="mt-4 max-w-[560px] text-[16px] leading-[1.75] text-its-slate-ink">
              {caseFeature.copy}
            </p>
          </div>

          <Link
            href={caseFeature.cta.href}
            className="inline-flex items-center gap-2 pb-1 text-[14px] font-semibold text-its-navy hover:text-its-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-accent"
          >
            {caseFeature.cta.label}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudiesIndex.items.map((item, index) => (
            <li key={item.slug} className="h-full">
              <Reveal delay={index * 0.05} className="h-full">
                <Link
                  href={item.href}
                  className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-its-line bg-white transition-shadow hover:shadow-[0_16px_38px_rgba(19,36,63,0.09)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-its-accent focus-visible:ring-offset-2"
                >
                  {item.image ? (
                    <div className="relative aspect-[16/9] overflow-hidden bg-its-cool">
                      <Image
                        src={item.image}
                        alt={item.alt ?? ""}
                        fill
                        sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/9] items-center justify-center bg-its-navy px-6">
                      <div className="w-full max-w-[250px]">
                        <NemoInterface rows={2} />
                      </div>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-its-accent-ink">
                      {item.eyebrow}
                    </p>
                    <h3 className="mt-2.5 text-[17px] font-semibold leading-[1.3] tracking-[-0.025em] text-its-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-its-slate-ink">
                      {item.summary}
                    </p>
                    <span className="mt-auto flex items-center gap-1.5 pt-5 text-[13px] font-semibold text-its-navy">
                      Read the case
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2}
                        aria-hidden
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
