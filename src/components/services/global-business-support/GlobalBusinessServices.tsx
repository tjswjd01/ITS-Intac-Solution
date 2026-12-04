import { Building2, ClipboardList, UsersRound, Warehouse, type LucideIcon } from "lucide-react";

import GlobalSectionHeader from "@/components/services/global-business-support/GlobalSectionHeader";
import { GBS_BODY, GBS_HEADING } from "@/components/services/global-business-support/globalBusinessTheme";
import Reveal from "@/components/site/Reveal";

import { support } from "@/content/globalBusinessSupport";

/**
 * 01 — what ITS can help with.
 *
 * Four support areas, not four photographs of a floor: the page already
 * carries one photograph, and the detailed occupation lists belong on the
 * Staffing page. The scope note says plainly what is not in ITS's hands.
 */
const icons: Record<(typeof support.items)[number]["key"], LucideIcon> = {
  workforce: UsersRound,
  facility: Warehouse,
  coordination: Building2,
  admin: ClipboardList,
};

export default function GlobalBusinessServices() {
  return (
    <section
      id="global-business-services"
      className="border-t border-black/[0.06] bg-white py-12 md:py-16"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <GlobalSectionHeader
          eyebrow={support.eyebrow}
          title={support.title}
          description={support.copy}
        />

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {support.items.map((item, index) => {
            const Icon = icons[item.key];

            return (
              <li key={item.key} className="h-full">
                <Reveal delay={index * 0.05} className="h-full">
                  <article className="flex h-full flex-col rounded-[18px] border border-its-line bg-its-offwhite p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white text-its-navy ring-1 ring-its-line">
                      <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                    </span>
                    <h3
                      className="mt-5 text-[16.5px] font-semibold leading-[1.3] tracking-[-0.025em]"
                      style={{ color: GBS_HEADING }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="mt-2.5 text-[14px] leading-[1.7]"
                      style={{ color: GBS_BODY }}
                    >
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 max-w-[760px] text-[13px] leading-[1.7] text-its-slate">
          {support.note}
        </p>
      </div>
    </section>
  );
}
