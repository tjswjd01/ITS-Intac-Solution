import {
  ArrowRight,
  BriefcaseBusiness,
  ClipboardCheck,
  Search,
  UserRoundSearch,
} from "lucide-react";

import { Eyebrow } from "@/components/site/primitives";

const searchSteps = [
  {
    number: "01",
    title: "Role alignment",
    detail: "Clarify the role, requirements and candidate profile with your team.",
    icon: BriefcaseBusiness,
  },
  {
    number: "02",
    title: "Recruiting & sourcing",
    detail: "Find relevant talent, including executive search for leadership needs.",
    icon: Search,
  },
  {
    number: "03",
    title: "Screening & evaluation",
    detail: "Review experience, skills and fit before candidates reach your team.",
    icon: ClipboardCheck,
  },
  {
    number: "04",
    title: "Candidate presentation",
    detail: "Share qualified candidates and coordinate the next steps in the search.",
    icon: UserRoundSearch,
  },
];

/** Shows the recruiting work ITS carries before the client makes the hire. */
export default function DirectHireSearchSupport() {
  return (
    <section
      aria-labelledby="search-support-heading"
      className="bg-its-charcoal py-16 text-white md:py-24"
    >
      <div className="layout-container">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow rule onDark index={1}>
              The Search, Handled
            </Eyebrow>
            <h2
              id="search-support-heading"
              className="mt-5 max-w-[560px] text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-white"
            >
              We take the search off your team’s plate.
            </h2>
          </div>
          <p className="max-w-[600px] text-[16.5px] leading-[1.75] text-[#D0D6DE] lg:border-l lg:border-white/20 lg:pl-8">
            From recruiting and sourcing to screening, executive search and candidate
            presentation, ITS coordinates the search so your team can focus on meeting
            and choosing the right person.
          </p>
        </div>

        <div className="mt-12 rounded-[24px] border border-white/10 bg-[#1D252E] p-5 sm:p-7 lg:p-9">
          <div className="mb-5 hidden items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#D5DCE4] lg:flex">
            <span className="w-[calc(80%-1.5rem)]">Handled by ITS</span>
            <span className="h-px flex-1 bg-white/20" aria-hidden />
            <span className="text-[#9CBDF0]">Your decision</span>
          </div>

          <div className="grid gap-3 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(210px,1.08fr)] lg:gap-2">
            {searchSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative flex min-w-0">
                  <article className="flex min-h-[204px] w-full flex-col rounded-[18px] border border-white/10 bg-[#303B47] p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-semibold tabular-nums text-[#B8C4D0]">
                        {step.number}
                      </span>
                      <Icon className="h-5 w-5 text-[#B8C4D0]" strokeWidth={1.6} aria-hidden />
                    </div>
                    <h3 className="mt-6 text-[16px] font-semibold leading-[1.3] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-[#D0D6DE]">
                      {step.detail}
                    </p>
                  </article>
                  {index < searchSteps.length - 1 ? (
                    <ArrowRight
                      className="absolute -right-[11px] top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-[#A3AEBE] lg:block"
                      aria-hidden
                    />
                  ) : null}
                </div>
              );
            })}

            <div className="flex min-w-0 items-center lg:pl-3">
              <div className="w-full rounded-[18px] border border-[#9CBDF0] bg-[#F5F6F8] p-5 text-its-navy sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-its-accent-ink">
                  Your decision
                </p>
                <h3 className="mt-3 text-[18px] font-semibold leading-[1.3] tracking-[-0.01em]">
                  Your team interviews, selects and employs the hire.
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-its-slate-ink">
                  ITS supports hiring coordination through the process.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-7 border-t border-white/15 pt-5 text-[15px] font-medium tracking-[-0.01em] text-white sm:text-[16px]">
            ITS leads the search. Your team makes the hire.
          </p>
        </div>
      </div>
    </section>
  );
}
