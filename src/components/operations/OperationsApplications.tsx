import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Reveal from "@/components/site/Reveal";
import { Eyebrow, SectionTitle, StatementBand } from "@/components/site/primitives";
import { applications } from "@/content/managedOperations";

/** The environments the managed-operations model applies to. Keeps device
 *  refurbishment as one application among several, not the whole identity. */
export default function OperationsApplications() {
  return (
    <section aria-labelledby="applications-heading" className="bg-its-offwhite py-12 md:py-16">
      <div className="layout-container">
        <div className="max-w-[680px]">
          <Eyebrow rule index={2}>
            {applications.eyebrow}
          </Eyebrow>
          <SectionTitle className="mt-5 text-[clamp(1.8rem,3.2vw,2.6rem)]">
            <span id="applications-heading">{applications.title}</span>
          </SectionTitle>
          <p className="mt-4 text-[16.5px] leading-[1.7] text-its-slate-ink">{applications.copy}</p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {applications.items.map((item, index) => (
            <li key={item.key}>
              <Reveal delay={index * 0.05} className="h-full">
                <article className="flex h-full flex-col rounded-[20px] border border-its-line bg-white p-7">
                  <span className="text-[12px] font-semibold tabular-nums text-its-accent-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em] text-its-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-its-slate-ink">
                    {item.description}
                  </p>
                  {"proof" in item && item.proof ? (
                    <Link
                      href={item.proof.href}
                      className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14.5px] font-semibold text-its-accent-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-navy"
                    >
                      {item.proof.label}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  ) : (
                    <span className="mt-auto pt-6" />
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <StatementBand className="mt-10" highlight="one owner for the whole operation.">
          Whatever the floor runs,
        </StatementBand>
      </div>
    </section>
  );
}
