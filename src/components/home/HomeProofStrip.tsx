import { Layers, Users, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { proof } from "./homeContent";

const icons: Record<(typeof proof.items)[number]["key"], LucideIcon> = {
  workforce: Users,
  repair: Wrench,
  enterprise: Layers,
};

/** Three light capability cards establish the total-operations proposition. */
export default function HomeProofStrip() {
  return (
    <section aria-label="ITS capabilities" className="relative z-10 -mt-14 bg-transparent pb-0 md:-mt-[59px]">
      <div className="layout-container">
        <ul className="grid overflow-hidden rounded-[20px] border border-[#E5E8ED] bg-white shadow-[0_16px_44px_rgba(20,36,61,0.14)] md:grid-cols-3">
          {proof.items.map((item) => {
            const Icon = icons[item.key];
            return (
              <li
                key={item.key}
                className="flex min-h-[106px] items-center gap-4 px-5 py-5 sm:px-7 md:min-h-[118px] md:justify-center lg:px-9 [&:not(:first-child)]:border-t md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-t-0"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3F5F8] text-[#14243D]">
                  <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
                </span>
                <span>
                  <span className="block text-[17px] font-semibold leading-[1.25] tracking-[-0.02em] text-its-navy">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-[14px] leading-[1.5] text-its-slate-ink">{item.label}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
