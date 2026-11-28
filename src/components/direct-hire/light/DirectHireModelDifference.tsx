import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";

import { Eyebrow } from "@/components/site/primitives";
import { comparisonV4 } from "@/content/directHire";

/**
 * 03 — Direct Placement beside Staffing & Workforce Management.
 *
 * One panel, three columns. The first three rows are the search, which both
 * models share. Everything from employer of record down is the employment
 * and operations block, tinted and set in bold, because that is where the
 * two models part: under Direct Placement the client carries all of it.
 *
 * Colour does the work a second column of prose would otherwise do — a blue
 * mark means ITS, a grey one means the client — so the answer is legible
 * before a word is read.
 */
const employmentBlockFrom = "Employer of record / direct employment";

function Answer({ value }: { value: string }) {
  const its = value.startsWith("ITS");
  const [lead, ...rest] = value.split(", ");
  const Icon = its ? Check : Minus;

  return (
    <span className="flex items-center gap-3">
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
          its ? "bg-its-accent text-white" : "bg-its-dusty-soft text-its-slate"
        }`}
      >
        <Icon className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
      </span>
      <span
        className={`text-[14px] leading-[1.4] sm:text-[15px] ${
          its ? "font-semibold text-its-navy" : "text-its-slate-ink"
        }`}
      >
        {lead}
        {rest.length > 0 ? (
          <span className="font-normal text-its-slate-ink">, {rest.join(", ")}</span>
        ) : null}
      </span>
    </span>
  );
}

export default function DirectHireModelDifference() {
  const rows = comparisonV4.rows;
  const blockStart = rows.findIndex((row) => row.label === employmentBlockFrom);

  return (
    <section
      id="hiring-models"
      aria-labelledby="model-difference-heading"
      className="relative scroll-mt-24 overflow-hidden bg-white py-12 md:py-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(62%_58%_at_50%_0%,rgba(43,95,180,0.07),rgba(43,95,180,0)_70%)]"
      />

      <div className="layout-container relative">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-16">
          <div>
            <Eyebrow rule index={3}>{comparisonV4.label}</Eyebrow>
            <h2
              id="model-difference-heading"
              className="mt-5 max-w-[580px] text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-its-navy"
            >
              {comparisonV4.title}
            </h2>
          </div>
          <p className="max-w-[520px] text-[16.5px] leading-[1.7] text-its-slate-ink lg:border-l lg:border-its-line lg:pl-8 lg:pt-3">
            {comparisonV4.copy}
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[26px] border border-its-line bg-white shadow-[0_18px_50px_rgba(19,36,63,0.08)]">
          <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)]">
            {/* Header band */}
            <div className="flex items-end bg-its-offwhite px-4 pb-5 pt-6 sm:px-6 sm:pb-6 sm:pt-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-its-slate">
                Responsibility
              </p>
            </div>

            <div className="border-l border-its-line bg-its-offwhite px-3 pb-5 pt-5 sm:px-6 sm:pb-6">
              <span className="inline-flex items-center rounded-full bg-its-accent px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white sm:text-[11px]">
                This model
              </span>
              <h3 className="mt-3 text-[15px] font-semibold leading-[1.2] tracking-[-0.03em] text-its-navy sm:text-[19px]">
                {comparisonV4.columns[0]}
              </h3>
              <p className="mt-1 text-[12px] leading-[1.45] text-its-slate-ink sm:text-[13.5px]">
                Your company employs the hire.
              </p>
            </div>

            <div className="border-l border-its-line bg-its-offwhite px-3 pb-5 pt-5 sm:px-6 sm:pb-6">
              <span className="inline-flex items-center rounded-full bg-its-dusty-soft px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-its-slate-ink sm:text-[11px]">
                Other model
              </span>
              <h3 className="mt-3 text-[15px] font-semibold leading-[1.2] tracking-[-0.03em] text-its-navy sm:text-[19px]">
                <Link
                  href={comparisonV4.staffingHref}
                  className="underline decoration-its-line decoration-2 underline-offset-[5px] hover:decoration-its-accent"
                >
                  <span className="sm:hidden">Staffing</span>
                  <span className="hidden sm:inline">{comparisonV4.columns[1]}</span>
                </Link>
              </h3>
              <p className="mt-1 text-[12px] leading-[1.45] text-its-slate-ink sm:text-[13.5px]">
                ITS employs the worker.
              </p>
            </div>

            {rows.map((row, index) => {
              // From employer of record down: the employment and operations
              // block, which is what the client carries under this model.
              const inBlock = index >= blockStart;
              const surface = inBlock ? "bg-its-accent-soft/55" : "bg-white";
              const rule = inBlock ? "border-white/70" : "border-its-line";

              return (
                <div key={row.label} className="contents">
                  <div
                    className={`flex items-center border-t px-4 py-3.5 sm:px-6 sm:py-4 ${surface} ${rule}`}
                  >
                    <span
                      className={`text-[13.5px] leading-[1.45] sm:text-[15px] ${
                        inBlock
                          ? "font-semibold text-its-navy"
                          : "text-its-slate-ink"
                      }`}
                    >
                      {row.label}
                    </span>
                  </div>

                  <div
                    className={`flex items-center border-l border-t px-3 py-3.5 sm:px-6 sm:py-4 ${surface} ${rule} border-l-its-line`}
                  >
                    <Answer value={row.direct} />
                  </div>

                  <div
                    className={`flex items-center border-l border-t px-3 py-3.5 sm:px-6 sm:py-4 ${surface} ${rule} border-l-its-line`}
                  >
                    <Answer value={row.staffing} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-[14px] text-its-slate-ink">
          {comparisonV4.link.text}{" "}
          <Link
            href={comparisonV4.link.href}
            className="font-semibold text-its-navy underline decoration-its-accent decoration-2 underline-offset-[5px] hover:text-its-accent-ink"
          >
            {comparisonV4.link.label}
          </Link>{" "}
          <ArrowRight className="inline h-3.5 w-3.5 align-[-2px]" aria-hidden />
        </p>

        <p className="mt-3 max-w-[760px] text-[13px] leading-[1.7] text-its-slate">
          {comparisonV4.note}
        </p>
      </div>
    </section>
  );
}
