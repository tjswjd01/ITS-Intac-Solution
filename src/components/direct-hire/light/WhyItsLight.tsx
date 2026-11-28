import { BarChart3, MessagesSquare, Settings2, UserRoundCheck, type LucideIcon } from "lucide-react";

import { Eyebrow } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";
import { whyItsV4 } from "@/content/directHire";

/**
 * 04 — four reasons, stated once.
 *
 * This replaces the Recruit / Record / Remember / Recommend block and the
 * supporting strip that repeated bilingual recruiting a second time; the
 * three strengths that used to sit under the hero are folded in here too.
 *
 * Owner's layout: four stacked cards, each with the number set large and
 * quiet, an accent edge, and the category icon held at the right.
 */
const icons: Record<(typeof whyItsV4.points)[number]["key"], LucideIcon> = {
  industry: Settings2,
  bilingual: MessagesSquare,
  market: BarChart3,
  evaluation: UserRoundCheck,
};

export default function WhyItsLight() {
  return (
    <section
      aria-labelledby="why-heading"
      className="relative overflow-hidden bg-its-offwhite py-12 md:py-16"
    >
      {/* A quiet arc behind the heading column, as on the owner's layout. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-32 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_70%_30%,rgba(43,95,180,0.10),rgba(43,95,180,0)_62%)]"
      />

      <div className="layout-container relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow rule index={4}>{whyItsV4.label}</Eyebrow>
            <h2
              id="why-heading"
              className="mt-5 max-w-[440px] text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-its-navy"
            >
              {whyItsV4.title}
            </h2>
            <p className="mt-5 max-w-[420px] text-[16.5px] leading-[1.75] text-its-slate-ink">
              {whyItsV4.copy}
            </p>
          </div>

          <ol className="space-y-4">
            {whyItsV4.points.map((point, index) => {
              const Icon = icons[point.key];

              return (
                <li key={point.key}>
                  <Reveal delay={index * 0.05}>
                    <article className="relative overflow-hidden rounded-[20px] bg-[linear-gradient(104deg,#F2F5FA_0%,#EDF1F8_52%,#F6F8FB_100%)] ring-1 ring-its-line/70">
                      <span
                        aria-hidden
                        className="absolute inset-y-0 left-0 w-[4px] bg-its-accent"
                      />

                      <div className="flex items-center gap-4 py-5 pl-6 pr-5 sm:gap-6 sm:pl-8 sm:pr-6">
                        <span
                          aria-hidden
                          className="text-[30px] font-semibold leading-none tracking-[-0.04em] text-[#C2CBD8] sm:text-[36px]"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span aria-hidden className="h-12 w-px shrink-0 bg-its-line" />

                        <div className="min-w-0 flex-1">
                          <h3 className="text-[16.5px] font-semibold leading-[1.3] tracking-[-0.025em] text-its-navy sm:text-[18px]">
                            {point.title}
                          </h3>
                          <p className="mt-1.5 text-[14px] leading-[1.6] text-its-slate-ink sm:text-[14.5px]">
                            {point.description}
                          </p>
                        </div>

                        <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-white/80 text-its-navy ring-1 ring-its-line sm:flex">
                          <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                        </span>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
