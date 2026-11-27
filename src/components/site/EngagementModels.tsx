import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import Reveal from "@/components/site/Reveal";
import { engagementModels, scopeSection, scopeStages } from "@/content/scope";

import { Eyebrow, SectionTitle } from "./primitives";

/**
 * The three engagement models as cards.
 *
 * Each card opens with a three-segment strip — finding the talent, managing
 * the workforce, running the operation — so the reader sees how far each
 * model reaches before reading a word. The copy is the owner-approved
 * message for each model; see src/content/scope.ts.
 */
export default function EngagementModels({
  className = "bg-its-offwhite py-12 md:py-16",
  index,
}: {
  className?: string;
  index?: number;
}) {
  return (
    <section aria-labelledby="scope-heading" className={className}>
      <div className="layout-container">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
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

        <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-[18px]">
          {engagementModels.map((model, i) => {
            const dark = model.tone === "dark";
            const accent = model.tone === "accent";

            return (
              <li key={model.key}>
                <Reveal delay={i * 0.06} className="h-full">
                  <article
                    className={`flex h-full flex-col rounded-[20px] p-6 md:p-7 ${
                      dark
                        ? "bg-its-navy"
                        : accent
                          ? "border border-[#C9DAF2] bg-white shadow-[0_12px_30px_rgba(43,95,180,0.08)]"
                          : "border border-its-line bg-white"
                    }`}
                  >
                    {/* How far this model reaches, before any words. */}
                    <div className="grid grid-cols-3 gap-1">
                      {scopeStages.map((stage) => {
                        const covered = model.stages.includes(stage.key);
                        return (
                          <span
                            key={stage.key}
                            aria-hidden
                            className={`h-2.5 rounded-[3px] ${
                              covered
                                ? dark
                                  ? "bg-[#9CBDF0]"
                                  : stage.key === "workforce"
                                    ? "bg-its-accent"
                                    : "bg-its-navy"
                                : dark
                                  ? "bg-white/15"
                                  : "bg-its-line"
                            }`}
                          />
                        );
                      })}
                    </div>
                    <div className="mt-2.5 grid grid-cols-3 gap-1">
                      {scopeStages.map((stage) => {
                        const covered = model.stages.includes(stage.key);
                        return (
                          <span
                            key={stage.key}
                            className={`text-center text-[10px] font-semibold uppercase tracking-[0.08em] ${
                              covered
                                ? dark
                                  ? "text-[#9CBDF0]"
                                  : "text-its-navy"
                                : dark
                                  ? "text-white/35"
                                  : "text-its-dusty"
                            }`}
                          >
                            {stage.label.split(" ").slice(-1)[0]}
                          </span>
                        );
                      })}
                    </div>
                    <span className="sr-only">
                      {`Covers: ${model.stages
                        .map((key) => scopeStages.find((s) => s.key === key)?.label)
                        .join(", ")}.`}
                    </span>

                    <p
                      className={`mt-6 text-[10.5px] font-semibold uppercase tracking-[0.14em] ${
                        dark ? "text-[#9CBDF0]" : accent ? "text-its-accent-ink" : "text-its-dusty"
                      }`}
                    >
                      {model.index} — {model.eyebrow}
                    </p>
                    <h3
                      className={`mt-2.5 text-[clamp(1.4rem,2.1vw,1.7rem)] font-semibold leading-[1.15] tracking-[-0.035em] ${
                        dark ? "text-white" : "text-its-navy"
                      }`}
                    >
                      {model.headline}
                    </h3>
                    <p
                      className={`mt-3 text-[14px] leading-[1.65] ${
                        dark ? "text-[#B9C6D8]" : "text-its-slate-ink"
                      }`}
                    >
                      {model.copy}
                    </p>

                    <ul
                      className={`mt-5 space-y-2 border-t pt-4 ${
                        dark ? "border-white/15" : accent ? "border-[#EAF0F8]" : "border-its-line"
                      }`}
                    >
                      {model.points.map((point) => (
                        <li
                          key={point}
                          className={`flex gap-2.5 text-[13px] leading-[1.5] ${
                            dark ? "text-[#DCE4EF]" : "text-its-slate-ink"
                          }`}
                        >
                          <Check
                            className={`mt-[3px] h-3.5 w-3.5 shrink-0 ${
                              dark ? "text-[#9CBDF0]" : accent ? "text-its-accent" : "text-its-slate"
                            }`}
                            strokeWidth={2.6}
                            aria-hidden
                          />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={model.href}
                      className={`mt-auto inline-flex items-center gap-2 pt-6 text-[13.5px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        dark
                          ? "text-white focus-visible:outline-white"
                          : "text-its-navy focus-visible:outline-its-navy"
                      }`}
                    >
                      {model.linkLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 max-w-[900px] text-[12.5px] leading-[1.6] text-its-slate">
          {scopeSection.footnote}
        </p>
      </div>
    </section>
  );
}
