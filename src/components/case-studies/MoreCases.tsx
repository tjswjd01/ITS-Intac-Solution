import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { caseStudiesIndex } from "@/content/caseStudies";

/** The other cases, at the foot of a case page. */
export default function MoreCases({ currentSlug }: { currentSlug: string }) {
  const others = caseStudiesIndex.items.filter((item) => item.slug !== currentSlug);

  return (
    <section aria-labelledby="more-cases-heading" className="section-shell border-t border-black/[0.06] bg-[#F5F6F8] !pb-14 !pt-14">
      <div className="layout-container">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-its-line pb-4">
          <h2
            id="more-cases-heading"
            className="text-[15px] font-semibold tracking-[-0.01em] text-its-navy"
          >
            Other case studies
          </h2>
          <Link
            href="/case-studies"
            className="text-[13.5px] font-medium text-its-accent-ink hover:underline"
          >
            See all three
          </Link>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {others.map((item) => (
            <li key={item.slug}>
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-[24px] border border-black/[0.08] bg-white p-6 shadow-[0_14px_45px_rgba(15,23,42,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-its-accent focus-visible:ring-offset-2"
              >
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-its-accent-ink">
                  {item.eyebrow}
                </p>
                <h3 className="mt-2.5 text-[18px] font-semibold leading-[1.3] tracking-[-0.03em] text-[#13243F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#566173]">
                  {item.summary}
                </p>
                <span className="mt-auto flex items-center gap-1.5 pt-4 text-[13px] font-semibold text-its-navy">
                  Read the case
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                    aria-hidden
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
