import Link from "next/link";
import { ArrowUpRight, CalendarCheck, ClipboardList, FileBarChart, UserRoundCog } from "lucide-react";

import { Eyebrow, SectionTitle } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";

import NemoInterface from "./NemoInterface";
import { nemo } from "@/content/managedOperations";

/**
 * 04 — NEMO, the internal workforce tool.
 *
 * The earlier version showed a mock dashboard with illustrative figures
 * (attendance 96%, 12 open issues, productivity +18%). None of them were
 * real, and a public page is not the place for invented numbers, so the
 * dashboard is gone. What is left is what NEMO actually does for the people
 * side of an operation, and a note saying what it does not do.
 *
 * Composition: one wide navy panel across the top carrying the interface
 * drawing — the only tile that is a link — and the three remaining
 * functions as equal cards underneath. The drawing is labelled as an
 * illustration: NEMO is internal, and this is not live data.
 */
const icons = {
  attendance: CalendarCheck,
  replacement: UserRoundCog,
  issues: ClipboardList,
  reporting: FileBarChart,
} as const;

/** Where the system panel sends a curious reader. */
const SYSTEM_TILE_HREF = "/case-studies/mobile-refurbishment";

export default function NEMOPlatform() {
  const [first, ...rest] = nemo.items;
  const FirstIcon = icons[first.key as keyof typeof icons];

  return (
    <section aria-labelledby="nemo-heading" className="bg-white py-14 md:py-20">
      <div className="layout-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start lg:gap-16">
          <div>
            <Eyebrow rule index={4}>
              {nemo.eyebrow}
            </Eyebrow>
            <SectionTitle className="mt-5 text-[clamp(1.8rem,3.2vw,2.6rem)]">
              <span id="nemo-heading">{nemo.title}</span>
            </SectionTitle>
            <p className="mt-5 max-w-[480px] text-[16px] leading-[1.75] text-its-slate-ink">
              {nemo.copy}
            </p>
            <p className="mt-6 max-w-[480px] border-l-2 border-its-accent/40 pl-4 text-[13.5px] leading-[1.65] text-its-slate">
              {nemo.note}
            </p>
          </div>

          <div className="space-y-4">
            {/* The system panel — the one that carries the weight, and the only link. */}
            <Reveal>
              <Link
                href={SYSTEM_TILE_HREF}
                className="group block rounded-[20px] bg-its-navy p-6 transition-colors hover:bg-[#0E1C35] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-its-accent focus-visible:ring-offset-2 sm:p-7"
              >
                <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] sm:gap-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white/10 text-white ring-1 ring-white/15">
                        <FirstIcon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-white/55 transition-colors group-hover:text-white sm:hidden"
                        strokeWidth={2}
                        aria-hidden
                      />
                    </div>

                    <h3 className="mt-5 text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                      {first.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#B9C6D8]">
                      {first.description}
                    </p>
                    <p className="mt-5 text-[13px] font-semibold text-white">
                      See it inside the refurbishment operation
                      <span
                        aria-hidden
                        className="ml-1 inline-block transition-transform group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </p>
                  </div>

                  <div>
                    <NemoInterface rows={3} />
                    <p className="mt-3 text-[11.5px] leading-[1.6] text-white/55">
                      Illustration of the NEMO interface — not live data.
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>

            <ul className="grid gap-4 sm:grid-cols-3">
              {rest.map((item, index) => {
                const Icon = icons[item.key as keyof typeof icons];

                return (
                  <li key={item.key} className="h-full">
                    <Reveal delay={(index + 1) * 0.05} className="h-full">
                      <article className="flex h-full flex-col rounded-[20px] border border-its-line bg-its-offwhite p-5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-white text-its-accent-ink ring-1 ring-its-line">
                          <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden />
                        </span>
                        {/* Pushed to the foot of the tile so a stretched tile reads as composed. */}
                        <h3 className="mt-auto pt-5 text-[15px] font-semibold leading-[1.3] tracking-[-0.02em] text-its-navy">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[13.5px] leading-[1.6] text-its-slate-ink">
                          {item.description}
                        </p>
                      </article>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
