import { Boxes, Building2, Cpu, Factory, type LucideIcon } from "lucide-react";

import { Eyebrow } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";
import { environments } from "@/content/industries";

/**
 * 01 — the four industry areas, as compact tiles.
 *
 * Four, matching the taxonomy on /about, with an outline icon and the
 * example roles on one line. No fifth tile for U.S. Market Entry: that is a
 * service, and it lives under Solutions.
 */
const icons: Record<(typeof environments.items)[number]["key"], LucideIcon> = {
  technology: Cpu,
  manufacturing: Factory,
  logistics: Boxes,
  corporate: Building2,
};

export default function WorkEnvironments() {
  return (
    <section aria-labelledby="environments-heading" className="bg-white py-12 md:py-16">
      <div className="layout-container">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow index={1} rule>
              {environments.eyebrow}
            </Eyebrow>
            <h2
              id="environments-heading"
              className="mt-5 max-w-[620px] text-[clamp(1.8rem,3.2vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-its-navy"
            >
              {environments.title}
            </h2>
          </div>
          <p className="max-w-[520px] text-[16px] leading-[1.75] text-its-slate-ink lg:border-l lg:border-its-line lg:pl-8">
            {environments.copy}
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {environments.items.map((item, index) => {
            const Icon = icons[item.key];

            return (
              <li key={item.key} id={item.key} className="h-full scroll-mt-28">
                <Reveal delay={index * 0.04} className="h-full">
                  <article className="flex h-full flex-col rounded-[18px] border border-its-line bg-its-offwhite p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-white text-its-navy ring-1 ring-its-line">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
                    </span>
                    <h3 className="mt-4 text-[17px] font-semibold leading-[1.3] tracking-[-0.025em] text-its-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-its-slate-ink">
                      {item.description}
                    </p>
                    <p className="mt-auto border-t border-its-line pt-4 text-[12.5px] leading-[1.6] text-its-slate">
                      {item.examples}
                    </p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 max-w-[760px] text-[13px] leading-[1.7] text-its-slate">
          {environments.note}
        </p>
      </div>
    </section>
  );
}
