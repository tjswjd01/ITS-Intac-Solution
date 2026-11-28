import Reveal from "@/components/site/Reveal";
import { Eyebrow, StatementBand } from "@/components/site/primitives";
import { processV3 } from "@/content/directHire";

/**
 * 02 — the six stages, on one hairline rail.
 *
 * One line each, and one stage marked: candidate evaluation is where ITS
 * argues it earns the fee, so it carries the accent — a heavier rule, a
 * ringed node and an underlined title. The shape of the cell is unchanged,
 * so the row keeps its height. The deck used to mark this step in coral;
 * coral left the palette in November, so the emphasis is the accent blue.
 *
 * The last stage says plainly where ITS stops — the client runs its own
 * employment onboarding.
 */
export default function ProcessTimeline() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-24 bg-its-offwhite py-12 md:py-16"
    >
      <div className="layout-container">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow rule index={2}>{processV3.label}</Eyebrow>
            <h2
              id="process-heading"
              className="mt-5 max-w-[560px] text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-its-navy"
            >
              {processV3.title}
            </h2>
          </div>
          <p className="max-w-[520px] text-[16.5px] leading-[1.7] text-its-slate-ink lg:border-l lg:border-its-line lg:pl-8">
            {processV3.copy}
          </p>
        </div>

        <ol className="relative mt-11 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {processV3.steps.map((step, index) => {
            const highlight = "highlight" in step && step.highlight;

            return (
              <li key={step.title} className="relative">
                <Reveal delay={(index % 3) * 0.05}>
                  {/* Same shape for every step. The marked one differs only
                      in colour: a heavier rule, a ringed node and an accent
                      label, so the column keeps its height. */}
                  <div
                    className={`pt-5 ${
                      highlight ? "border-t-2 border-its-accent" : "border-t border-its-line"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`absolute left-0 rounded-full bg-its-accent ${
                        highlight
                          ? "-top-[5px] h-[11px] w-[11px] ring-4 ring-its-accent/20"
                          : "-top-[3.5px] h-[7px] w-[7px]"
                      }`}
                    />
                    <p
                      className={`font-mono text-[11px] tracking-[0.16em] ${
                        highlight ? "font-semibold text-its-accent-ink" : "text-its-slate"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")} · {step.sub}
                    </p>
                    <h3
                      className={`mt-2 text-[16.5px] font-semibold leading-[1.3] tracking-[-0.02em] text-its-navy ${
                        highlight ? "underline decoration-its-accent decoration-2 underline-offset-[6px]" : ""
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.65] text-its-slate-ink">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <StatementBand className="mt-12" highlight={processV3.statement[1]}>
          {processV3.statement[0]}
        </StatementBand>
      </div>
    </section>
  );
}
