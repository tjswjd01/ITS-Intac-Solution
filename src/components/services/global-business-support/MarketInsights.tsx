import {
  Banknote,
  Building2,
  HeartPulse,
  Home,
  Scale,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import { GlobalSectionEyebrow } from "@/components/services/global-business-support/GlobalSectionHeader";
import { GBS_BODY, GBS_HEADING } from "@/components/services/global-business-support/globalBusinessTheme";
import Reveal from "@/components/site/Reveal";

import { insights } from "@/content/globalBusinessSupport";

/**
 * 03 — the practical questions a company asks before it lands.
 *
 * Six tiles, two rows of three, on the owner's approved layout with the
 * right-hand illustration dropped. The closing band repeats no CTA; it is a
 * statement, and the page's only ask is at the foot.
 *
 * The owner's reference marks the accent in coral. Coral left the palette in
 * November, so the accent here is the ITS blue.
 */
const icons: Record<(typeof insights.items)[number]["key"], LucideIcon> = {
  talent: UsersRound,
  salary: Banknote,
  employment: Scale,
  relocation: Home,
  living: HeartPulse,
  network: Building2,
};

export default function MarketInsights() {
  return (
    <section
      id="market-insights"
      className="border-t border-black/[0.06] bg-white py-12 md:py-16"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <div className="max-w-[780px]">
          <GlobalSectionEyebrow>{insights.eyebrow}</GlobalSectionEyebrow>
          <h2
            className="mt-5 text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.04em]"
            style={{ color: GBS_HEADING }}
          >
            {insights.title} <span className="text-its-accent">{insights.accent}</span>
          </h2>
          <p className="mt-5 text-[15px] leading-[1.8] md:text-base" style={{ color: GBS_BODY }}>
            {insights.copy}
          </p>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {insights.items.map((item, index) => {
            const Icon = icons[item.key];

            return (
              <li key={item.key} className="h-full">
                <Reveal delay={(index % 3) * 0.05} className="h-full">
                  <article className="flex h-full gap-4 rounded-[18px] border border-its-line bg-white p-5 shadow-[0_10px_26px_rgba(19,36,63,0.05)]">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-its-accent-soft text-its-accent-ink">
                      <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h3
                        className="text-[16px] font-semibold leading-[1.3] tracking-[-0.025em]"
                        style={{ color: GBS_HEADING }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="mt-1.5 text-[13.5px] leading-[1.65]"
                        style={{ color: GBS_BODY }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex items-center gap-5 rounded-[20px] bg-its-navy px-6 py-6 sm:gap-7 sm:px-9">
          <span
            aria-hidden
            className="hidden h-12 w-px shrink-0 bg-white/20 sm:block"
          />
          <p className="text-[clamp(1.1rem,2.1vw,1.55rem)] font-semibold leading-[1.3] tracking-[-0.03em] text-white">
            {insights.band.lead}{" "}
            <span className="text-[#9CBDF0]">{insights.band.accent}</span>
          </p>
        </div>

        <p className="mt-5 max-w-[800px] text-[13px] leading-[1.7] text-its-slate">
          {insights.note}
        </p>
      </div>
    </section>
  );
}
