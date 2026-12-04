import GlobalSectionHeader from "@/components/services/global-business-support/GlobalSectionHeader";
import { GBS_BODY, GBS_HEADING } from "@/components/services/global-business-support/globalBusinessTheme";
import Reveal from "@/components/site/Reveal";

import { whyIts } from "@/content/globalBusinessSupport";

/**
 * 04 — why this partner.
 *
 * Four grounded points and no company statistics. The figures that used to
 * close this page — 20+ years, 1,000+ workers deployed, 10+ states — had no
 * record behind them and are gone, along with the partner logo wall.
 */
export default function WhyChooseITSGlobal() {
  return (
    <section
      id="why-its-global"
      className="border-t border-black/[0.06] bg-[#F5F6F8] py-12 md:py-16"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <GlobalSectionHeader
            eyebrow={whyIts.eyebrow}
            title={whyIts.title}
            description={whyIts.copy}
            className="lg:sticky lg:top-32 lg:self-start"
          />

          <ol className="border-t border-its-line">
            {whyIts.items.map((item, index) => (
              <li key={item.key}>
                <Reveal delay={index * 0.05}>
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-5 border-b border-its-line py-6 sm:gap-8">
                    <span
                      aria-hidden
                      className="pt-1 font-mono text-[13px] font-semibold tabular-nums text-its-dusty"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3
                        className="text-[18px] font-semibold leading-[1.3] tracking-[-0.03em]"
                        style={{ color: GBS_HEADING }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="mt-2.5 max-w-[560px] text-[15px] leading-[1.7]"
                        style={{ color: GBS_BODY }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
