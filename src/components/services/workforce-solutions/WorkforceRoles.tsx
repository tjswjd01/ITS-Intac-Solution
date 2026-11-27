import Image from "next/image";
import {
  Code2,
  Laptop,
  Layers,
  Package,
  Smartphone,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

import { Eyebrow, SectionTitle } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";

import { roles } from "@/content/workforceSolutions";

/**
 * 03 — the breadth of the workforce.
 *
 * Six cards on the owner's mockup: a photograph fading into the card, the
 * category icon sitting on the fade, then the roles as chips. The corporate
 * card has no office photograph yet, so it shows a plain cool surface
 * instead of a stock office; nothing here is a stock or generated image.
 */
const icons: Record<string, LucideIcon> = {
  refurbishment: Smartphone,
  quality: Layers,
  corporate: Laptop,
  engineering: Code2,
  packaging: Package,
  warehouse: Warehouse,
};

export default function WorkforceRoles() {
  return (
    <section aria-labelledby="roles-heading" className="bg-white py-14 md:py-18">
      <div className="layout-container">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow rule index={3}>
              {roles.eyebrow}
            </Eyebrow>
            <SectionTitle className="mt-5 text-[clamp(1.7rem,3vw,2.4rem)]">
              <span id="roles-heading">{roles.title}</span>
            </SectionTitle>
          </div>
          <p className="max-w-[520px] text-[16px] leading-[1.75] text-its-slate-ink lg:border-l lg:border-its-line lg:pl-8">
            {roles.copy}
          </p>
        </div>

        <ul className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {roles.groups.map((group, index) => {
            const Icon = icons[group.key];

            return (
              <li key={group.key} className="h-full">
                <Reveal delay={(index % 3) * 0.06} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-its-line bg-white shadow-[0_14px_34px_rgba(19,36,63,0.07)]">
                    <div className="relative h-[170px] w-full overflow-hidden bg-its-cool">
                      {group.image ? (
                        <Image
                          src={group.image}
                          alt={group.imageAlt}
                          fill
                          sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                          className="object-cover"
                        />
                      ) : (
                        <div
                          aria-hidden
                          className="h-full w-full bg-[linear-gradient(140deg,#EAEDF2_0%,#F5F6F8_55%,#E5E8ED_100%)]"
                        />
                      )}
                      {/* The photograph fades into the card rather than ending on a hard edge. */}
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0)_34%,rgba(255,255,255,0.82)_74%,#FFFFFF_100%)]"
                      />
                    </div>

                    <div className="relative -mt-11 flex flex-1 flex-col px-6 pb-6">
                      <span className="flex h-12 w-12 items-center justify-center rounded-[15px] border border-its-line bg-white text-its-navy shadow-[0_6px_18px_rgba(19,36,63,0.08)]">
                        <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                      </span>

                      <h3 className="mt-5 text-[19px] font-semibold leading-[1.25] tracking-[-0.03em] text-its-navy">
                        {group.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-[1.65] text-its-slate-ink">
                        {group.description}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {group.examples.map((example) => (
                          <li
                            key={example}
                            className="rounded-full bg-its-offwhite px-3.5 py-1.5 text-[13px] text-its-slate-ink"
                          >
                            {example}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 max-w-[760px] text-[13px] leading-[1.7] text-its-slate">{roles.note}</p>
      </div>
    </section>
  );
}
