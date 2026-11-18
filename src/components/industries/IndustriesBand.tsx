import { Building2, Globe2, Layers, Target, type LucideIcon } from "lucide-react";

import Reveal from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/primitives";
import { industriesBand } from "@/content/industries";

const icons: Record<(typeof industriesBand.items)[number]["key"], LucideIcon> = {
  models: Layers,
  scope: Target,
  texas: Building2,
  bilingual: Globe2,
};

/**
 * The dark band the reference uses for big figures. ITS publishes no
 * operating figures yet, so this carries qualitative constants instead.
 * TODO(owner): approve figures and this becomes a numbers band.
 */
export default function IndustriesBand() {
  return (
    <section aria-labelledby="industries-band-heading" className="bg-white pb-16 md:pb-24">
      <div className="layout-container">
        <div className="rounded-[28px] bg-its-navy px-7 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div className="max-w-[620px]">
            <Eyebrow onDark rule>
              {industriesBand.eyebrow}
            </Eyebrow>
            <SectionTitle className="mt-5 text-[clamp(1.7rem,3vw,2.4rem)] text-white">
              <span id="industries-band-heading">{industriesBand.title}</span>
            </SectionTitle>
          </div>

          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {industriesBand.items.map((item, index) => {
              const Icon = icons[item.key];
              return (
                <li key={item.key}>
                  <Reveal delay={index * 0.06}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-white/10 text-[#F2B4A6]">
                      <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                    </span>
                    <p className="mt-5 border-t border-white/15 pt-5 text-[clamp(1.1rem,1.7vw,1.35rem)] font-semibold leading-[1.25] tracking-[-0.02em] text-white">
                      {item.title}
                    </p>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#B4C0CE]">{item.label}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
