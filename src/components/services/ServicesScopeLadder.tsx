import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Eyebrow, SectionTitle, navyButtonClassName } from "@/components/site/primitives";

const models = [
  {
    number: "01",
    title: "Direct Placement",
    summary: "ITS leads the search. Your company employs the hire.",
    href: "/services/direct-hire",
    height: "lg:min-h-[340px]",
    itsItems: ["Recruiting", "Sourcing", "Screening", "Candidate presentation"],
    clientItems: ["Employment", "Day-to-day management"],
  },
  {
    number: "02",
    title: "Staffing & Workforce Management",
    summary: "ITS employs the worker and handles applicable employment administration.",
    href: "/services/workforce-solutions",
    height: "lg:min-h-[405px]",
    itsItems: ["Recruiting", "Employer of record", "Applicable employment administration"],
    clientItems: ["Process & quality"],
    variable: "Day-to-day direction varies by assignment and contract.",
  },
  {
    number: "03",
    title: "Managed Operations",
    summary: "A broader operational scope, defined for each engagement.",
    href: "/services/operations",
    height: "lg:min-h-[470px]",
    potentialItems: ["Workforce", "Supervisors", "Processes", "Systems", "KPIs"],
  },
];

function ScopeTags({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[12px] font-medium leading-[1.35] text-white sm:text-[12.5px]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** A progressive scope graphic for the Solutions hub; keeps contract limits explicit. */
export default function ServicesScopeLadder() {
  return (
    <section aria-labelledby="scope-heading" className="bg-its-offwhite py-12 md:py-16">
      <div className="layout-container">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow rule index={2}>How Much We Take On</Eyebrow>
            <SectionTitle className="mt-5">
              <span id="scope-heading">You decide where your work ends.</span>
            </SectionTitle>
          </div>
          <p className="max-w-[560px] text-[16.5px] leading-[1.7] text-its-slate-ink lg:border-l lg:border-its-line lg:pl-8">
            Move from a focused search to a broader operating partnership. The blocks
            show the kinds of responsibilities ITS may carry; each engagement defines
            its own scope.
          </p>
        </div>

        <div className="mt-10 hidden items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-its-slate-ink sm:flex">
          <span>Narrower support</span>
          <span className="relative h-px flex-1 bg-its-line" aria-hidden>
            <span className="absolute -right-0.5 -top-[4px] h-2 w-2 rotate-45 border-r border-t border-its-slate" />
          </span>
          <span>Broader operating scope</span>
        </div>

        <div className="mt-7 grid gap-4 lg:grid-cols-3 lg:items-end lg:gap-5">
          {models.map((model) => (
            <article
              key={model.number}
              className={`flex flex-col rounded-[22px] border border-its-line bg-white p-5 shadow-[0_10px_28px_rgba(20,36,61,0.045)] sm:p-6 ${model.height}`}
            >
              <div className="mb-5">
                <p className="text-[11px] font-semibold tabular-nums tracking-[0.14em] text-its-accent-ink">
                  {model.number}
                </p>
                <h3 className="mt-2 text-[19px] font-semibold leading-[1.25] tracking-[-0.02em] text-its-navy sm:text-[21px]">
                  {model.title}
                </h3>
                <p className="mt-2 min-h-[44px] text-[13.5px] leading-[1.55] text-its-slate-ink">
                  {model.summary}
                </p>
              </div>

              {model.itsItems ? (
                <div className="rounded-[16px] bg-its-navy p-4 sm:p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#CBD3DD]">
                    ITS may carry
                  </p>
                  <ScopeTags items={model.itsItems} />
                </div>
              ) : null}

              {"variable" in model ? (
                <div className="mt-3 rounded-[14px] border border-dashed border-its-accent px-4 py-3">
                  <p className="text-[12.5px] font-medium leading-[1.5] text-its-accent-ink">
                    {model.variable}
                  </p>
                </div>
              ) : null}

              {model.clientItems ? (
                <div className="mt-3 rounded-[14px] bg-its-offwhite px-4 py-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-its-slate-ink">
                    Client retains
                  </p>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-its-navy">
                    {model.clientItems.join(" · ")}
                  </p>
                </div>
              ) : null}

              {model.potentialItems ? (
                <div className="rounded-[16px] border-2 border-dashed border-its-accent/70 bg-[#F7F9FC] p-4 sm:p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-its-accent-ink">
                    May be included by agreement
                  </p>
                  <ul className="mt-3 grid grid-cols-2 gap-2">
                    {model.potentialItems.map((item) => (
                      <li
                        key={item}
                        className="rounded-[10px] bg-white px-3 py-2 text-[12.5px] font-medium text-its-navy shadow-[0_0_0_1px_#E2E5EA]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[12px] leading-[1.5] text-its-slate-ink">
                    Specific responsibilities are set for each engagement.
                  </p>
                </div>
              ) : null}

              <Link
                href={model.href}
                className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-[13.5px] font-semibold text-its-navy underline decoration-its-accent decoration-2 underline-offset-4 hover:text-its-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-navy"
              >
                Explore {model.title}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-7 flex flex-col gap-5 border-t border-its-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <ul aria-label="Scope graphic legend" className="flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-its-slate-ink">
            <li className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-its-navy" aria-hidden />
              ITS may carry
            </li>
            <li className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-its-offwhite ring-1 ring-its-line" aria-hidden />
              Client retains
            </li>
            <li className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm border border-dashed border-its-accent" aria-hidden />
              Varies by agreement
            </li>
          </ul>
          <Link href="/contact" className={`${navyButtonClassName} shrink-0`}>
            Talk Through Your Scope
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
