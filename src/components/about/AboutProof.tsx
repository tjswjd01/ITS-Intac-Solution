import { Building2, CalendarDays, UsersRound, Wrench, type LucideIcon } from "lucide-react";

import { aboutProof } from "@/content/about";
import CountUpNumber from "@/components/about/CountUpNumber";

const icons: Record<(typeof aboutProof)[number]["key"], LucideIcon> = {
  since: CalendarDays,
  engineering: Wrench,
  workforce: UsersRound,
  enterprise: Building2,
};

const dividers = [
  "",
  "border-l",
  "border-t lg:border-l lg:border-t-0",
  "border-l border-t lg:border-t-0",
];

/** Factual company milestones and capabilities; no unapproved volume claims. */
export default function AboutProof() {
  return (
    <section aria-label="ITS at a glance" className="bg-[#F7F6F3] py-4 sm:py-5">
      <div className="layout-container">
        <ul className="grid grid-cols-2 overflow-hidden rounded-[18px] border border-[#E5E8ED] bg-white shadow-[0_12px_36px_rgba(20,36,61,0.10)] lg:grid-cols-4">
          {aboutProof.map((item, index) => {
            const Icon = icons[item.key];

            return (
              <li key={item.key} className={`border-[#E5E8ED] ${dividers[index]}`}>
                <div className="flex min-h-[88px] items-center gap-3 px-3 py-4 sm:min-h-[96px] sm:gap-4 sm:px-5 lg:justify-center lg:px-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#EEF1F5] text-[#14243D] sm:h-11 sm:w-11">
                    <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
                  </span>
                  <p className="min-w-0">
                    <span className="block text-[15px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#14243D] sm:text-[18px]">
                      {item.key === "since" ? (
                        <>
                          {item.prefix}
                          <CountUpNumber value={item.value} useGrouping={false} />
                        </>
                      ) : (
                        item.title
                      )}
                    </span>
                    <span className="mt-1 block text-[11px] leading-[1.35] text-[#758194] sm:text-[13px]">
                      {item.label}
                    </span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
