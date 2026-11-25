import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";

import {
  ownerLabel,
  scopeAreas,
  scopeModels,
  scopeSection,
  type Owner,
} from "@/content/scope";

import { Eyebrow, SectionTitle, navyButtonClassName } from "./primitives";

const cellTone: Record<Owner, string> = {
  its: "bg-its-navy text-white",
  shared: "bg-its-accent-soft text-its-accent-ink",
  client: "bg-white text-its-slate-ink ring-1 ring-inset ring-its-line",
  "n/a": "bg-transparent text-its-slate",
};

function Cell({ owner }: { owner: Owner }) {
  return (
    <span
      className={`inline-flex min-h-8 w-full items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[13px] font-medium ${cellTone[owner]}`}
    >
      {owner === "its" ? <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden /> : null}
      {owner === "n/a" ? <Minus className="h-3.5 w-3.5" aria-hidden /> : null}
      {owner === "n/a" ? <span className="sr-only">Not applicable</span> : ownerLabel[owner]}
    </span>
  );
}

/**
 * The scope model as one table: rows are what an operation needs, columns are
 * the three engagement models. It is the clearest statement of what "total
 * management" means, so it appears on both the Home page and the hub.
 */
export default function ScopeTable({
  className,
  index,
}: {
  className?: string;
  index?: number;
}) {
  return (
    <section aria-labelledby="scope-heading" className={className}>
      <div className="layout-container">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow rule index={index}>
              {scopeSection.eyebrow}
            </Eyebrow>
            <SectionTitle className="mt-5 text-[clamp(1.8rem,3.2vw,2.6rem)]">
              <span id="scope-heading">{scopeSection.title}</span>
            </SectionTitle>
          </div>
          <p className="max-w-[520px] text-[16.5px] leading-[1.7] text-its-slate-ink lg:border-l lg:border-its-line lg:pl-8">
            {scopeSection.copy}
          </p>
        </div>

        {/* Desktop: one grid, areas down the side, models across the top. */}
        <div className="mt-10 hidden overflow-hidden rounded-[24px] border border-its-line bg-white md:block">
          <div className="grid grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]">
            <div className="border-b border-its-line px-6 py-5" />
            {scopeModels.map((model) => (
              <div
                key={model.key}
                className={`border-b border-l border-its-line px-5 py-5 text-center ${
                  model.widest ? "bg-its-offwhite" : ""
                }`}
              >
                <p className="text-[16.5px] font-semibold tracking-[-0.01em] text-its-navy">
                  {model.title}
                </p>
                <p className="mt-1 text-[13px] leading-[1.5] text-its-slate-ink">{model.summary}</p>
              </div>
            ))}

            {scopeAreas.map((area) => (
              <div key={area.key} className="contents">
                <div className="border-b border-its-line px-6 py-4 last:border-b-0">
                  <p className="text-[15px] font-semibold text-its-navy">{area.label}</p>
                  <p className="mt-0.5 text-[12.5px] leading-[1.45] text-its-slate-ink">{area.note}</p>
                </div>
                {scopeModels.map((model) => (
                  <div
                    key={model.key}
                    className={`flex items-center border-b border-l border-its-line px-4 py-4 ${
                      model.widest ? "bg-its-offwhite" : ""
                    }`}
                  >
                    <Cell owner={model.owners[area.key]} />
                  </div>
                ))}
              </div>
            ))}

            <div className="px-6 py-5" />
            {scopeModels.map((model) => (
              <div
                key={model.key}
                className={`border-l border-its-line px-4 py-5 text-center ${
                  model.widest ? "bg-its-offwhite" : ""
                }`}
              >
                <Link
                  href={model.href}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-its-navy hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-navy"
                >
                  Details
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Phones: one card per model, so nothing scrolls sideways. */}
        <ul className="mt-8 grid gap-4 md:hidden">
          {scopeModels.map((model) => (
            <li
              key={model.key}
              className={`rounded-[20px] border bg-white p-5 ${
                model.widest ? "border-its-accent" : "border-its-line"
              }`}
            >
              <p className="text-[17px] font-semibold tracking-[-0.01em] text-its-navy">
                {model.title}
              </p>
              <p className="mt-1 text-[13.5px] text-its-slate-ink">{model.summary}</p>
              <dl className="mt-4 space-y-2">
                {scopeAreas.map((area) => (
                  <div key={area.key} className="flex items-center justify-between gap-4">
                    <dt className="text-[13.5px] text-its-slate-ink">{area.label}</dt>
                    <dd className="w-[86px] shrink-0">
                      <Cell owner={model.owners[area.key]} />
                    </dd>
                  </div>
                ))}
              </dl>
              <Link
                href={model.href}
                className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-its-navy hover:underline"
              >
                Details
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[640px] text-[13px] leading-[1.6] text-its-slate">
            {scopeSection.footnote}
          </p>
          <Link href={scopeSection.cta.href} className={`${navyButtonClassName} shrink-0`}>
            {scopeSection.cta.label}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
