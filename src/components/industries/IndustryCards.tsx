import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Reveal from "@/components/site/Reveal";
import { industries } from "@/content/industries";

/** Numbered cards, one of them set in coral, each with a corner arrow — the
 *  layout the owner's reference uses for a set of equal-weight offers. */
export default function IndustryCards() {
  return (
    <section aria-label="Industries" className="bg-white py-16 md:py-24">
      <div className="layout-container">
        <ul className="grid gap-4 md:grid-cols-2">
          {industries.map((industry, index) => {
            const featured = industry.featured === true;
            return (
              <li key={industry.id} id={industry.id} className="scroll-mt-28">
                <Reveal delay={index * 0.05} className="h-full">
                  <article
                    className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] p-7 lg:p-9 ${
                      featured
                        ? "bg-its-coral-soft ring-1 ring-its-coral"
                        : "border border-its-line bg-its-offwhite"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-[13px] font-semibold tabular-nums text-its-coral-ink">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="h-px flex-1 bg-its-line" aria-hidden />
                    </div>

                    <div className="relative mt-6 h-[118px] overflow-hidden rounded-[16px] bg-white sm:h-[140px]">
                      <Image
                        src={industry.image}
                        alt={industry.imageAlt}
                        fill
                        sizes="(min-width: 768px) 44vw, 100vw"
                        className="object-cover"
                      />
                    </div>

                    <h2 className="mt-7 text-[clamp(1.35rem,2.2vw,1.7rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-its-navy">
                      {industry.name}
                    </h2>
                    <p className="mt-3 max-w-[460px] text-[15.5px] leading-[1.7] text-its-slate-ink">
                      {industry.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {industry.support.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-[14.5px] leading-[1.55] text-its-slate-ink"
                        >
                          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-its-coral" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-8">
                      {industry.solutions.map((solution) => (
                        <Link
                          key={solution.href}
                          href={solution.href}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#C9CFD8] bg-white px-4 text-[13.5px] font-medium text-its-navy transition-colors hover:border-its-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-navy"
                        >
                          {solution.label}
                        </Link>
                      ))}
                    </div>

                    <span
                      aria-hidden
                      className="pointer-events-none absolute bottom-7 right-7 flex h-11 w-11 items-center justify-center rounded-full bg-its-navy text-white transition-transform duration-200 group-hover:-translate-y-0.5 lg:bottom-9 lg:right-9"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
