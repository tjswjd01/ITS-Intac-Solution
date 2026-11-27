import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, UsersRound } from "lucide-react";

import { Eyebrow } from "@/components/site/primitives";

const sharedSupport = [
  "Recruiting",
  "Sourcing",
  "Screening",
  "Candidate presentation",
];

const comparisons = [
  {
    key: "direct-hire",
    title: "Direct Placement",
    subtitle: "Your company employs the selected candidate.",
    icon: BriefcaseBusiness,
    featured: true,
    differences: [
      { label: "Employment", value: "Your company hires the candidate." },
      { label: "Employment administration", value: "Handled by your company." },
      { label: "Day-to-day management", value: "Managed by your team." },
    ],
  },
  {
    key: "staffing",
    title: "Staffing & Workforce Management",
    subtitle: "ITS employs and places the worker.",
    icon: UsersRound,
    featured: false,
    differences: [
      { label: "Employment", value: "ITS is the employer of record." },
      { label: "Employment administration", value: "ITS handles applicable administration." },
      { label: "Day-to-day direction", value: "Directed by your team; ITS manages the people." },
    ],
  },
];

/** Keeps shared recruiting support together and compares only model differences. */
export default function DirectHireModelDifference() {
  return (
    <section
      id="hiring-models"
      aria-labelledby="model-difference-heading"
      className="scroll-mt-24 bg-its-offwhite py-12 md:py-16"
    >
      <div className="layout-container">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow rule index={4}>Direct Placement &amp; Staffing</Eyebrow>
            <h2
              id="model-difference-heading"
              className="mt-5 max-w-[580px] text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-its-navy"
            >
              Same search support. Different employment model.
            </h2>
          </div>
          <p className="max-w-[560px] text-[16.5px] leading-[1.7] text-its-slate-ink lg:border-l lg:border-its-line lg:pl-8">
            ITS supports recruiting in both. The difference is who employs the worker
            and handles employment administration.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[22px] border border-its-line bg-white">
          <div className="flex flex-col gap-5 bg-its-navy px-6 py-6 text-white sm:px-8 md:flex-row md:items-center md:gap-8 md:px-10">
            <div className="shrink-0 md:w-[190px]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#CBD3DD]">
                Shared in both
              </p>
              <p className="mt-1.5 text-[17px] font-semibold">ITS supports the search</p>
            </div>
            <ul className="grid flex-1 grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-4 md:border-l md:border-white/20 md:pl-8">
              {sharedSupport.map((item, index) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-white sm:text-[14.5px]">
                  <span className="mt-0.5 text-[11px] font-semibold tabular-nums text-[#9CBDF0]">
                    0{index + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid md:grid-cols-2">
            {comparisons.map((model, index) => {
              const Icon = model.icon;
              return (
                <article
                  key={model.key}
                  className={`p-6 sm:p-8 lg:p-10 ${
                    index === 0 ? "border-b border-its-line md:border-b-0 md:border-r" : "bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-its-accent-ink">
                        {model.featured ? "This page" : "Related model"}
                      </p>
                      <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.025em] text-its-navy sm:text-[24px]">
                        {model.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.55] text-its-slate-ink">
                        {model.subtitle}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-its-dusty-soft text-its-slate-ink">
                      <Icon className="h-[19px] w-[19px]" strokeWidth={1.6} aria-hidden />
                    </span>
                  </div>

                  <dl className="mt-7 divide-y divide-its-line border-y border-its-line">
                    {model.differences.map((item) => (
                      <div key={item.label} className="grid gap-1.5 py-4 sm:grid-cols-[minmax(150px,0.75fr)_minmax(0,1fr)] sm:gap-5">
                        <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-its-slate-ink">
                          {item.label}
                        </dt>
                        <dd className="text-[14.5px] leading-[1.55] text-its-navy">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-[14px] leading-[1.6] text-its-slate-ink">
          Need support beyond recruiting and employment administration?{" "}
          <Link
            href="/services/operations"
            className="inline-flex items-center gap-1.5 font-semibold text-its-navy underline decoration-its-accent decoration-2 underline-offset-4 hover:text-its-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-navy"
          >
            Explore Managed Operations
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  );
}
