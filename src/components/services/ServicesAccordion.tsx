"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Cog,
  Globe,
  Settings2,
  UserRoundSearch,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import { servicesHubSolutions } from "@/content/servicesHub";

const icons: Record<(typeof servicesHubSolutions)[number]["key"], LucideIcon> = {
  "managed-operations": Settings2,
  staffing: UsersRound,
  "direct-hire": UserRoundSearch,
  "market-entry": Globe,
  automation: Cog,
};

export default function ServicesAccordion() {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <div className="space-y-2">
      {servicesHubSolutions.map((solution) => {
        const Icon = icons[solution.key];
        const expanded = openKey === solution.key;
        const panelId = `service-detail-${solution.key}`;
        const triggerId = `service-trigger-${solution.key}`;

        return (
          <article
            key={solution.key}
            className="overflow-hidden rounded-[14px] border border-its-line bg-white"
          >
            <button
              id={triggerId}
              type="button"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setOpenKey(expanded ? null : solution.key)}
              className="grid w-full grid-cols-[30px_minmax(0,1fr)_20px] items-center gap-3 px-3 py-3 text-left sm:px-4"
            >
              <Icon className="h-6 w-6 text-[#D97868]" strokeWidth={1.7} aria-hidden />
              <span className="min-w-0">
                <span className="block text-[14px] font-semibold leading-[1.25] text-its-navy">
                  {solution.title}
                </span>
                <span className="mt-1 block text-[12px] leading-[1.35] text-its-slate-ink">
                  {solution.summary}
                </span>
              </span>
              <ChevronDown
                className={`h-4 w-4 text-its-navy transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                aria-hidden
              />
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!expanded}
              inert={!expanded}
              className={`grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="border-t border-its-line px-4 pb-4 pt-3 pl-[58px]">
                  <p className="text-[13px] leading-[1.55] text-its-slate-ink">
                    {solution.subtext}
                  </p>
                  <Link
                    href={solution.href}
                    className="mt-3 inline-flex min-h-9 items-center gap-2 text-[12.5px] font-semibold text-its-navy underline decoration-[#D97868] underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-navy"
                  >
                    Explore {solution.title}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
