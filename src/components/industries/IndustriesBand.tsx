import { Building2, Globe2, Layers, Target, type LucideIcon } from "lucide-react";

import Reveal from "@/components/site/Reveal";
import { Eyebrow } from "@/components/site/primitives";
import { industriesBand } from "@/content/industries";

const icons: Record<(typeof industriesBand.items)[number]["key"], LucideIcon> = {
  models: Layers, scope: Target, texas: Building2, bilingual: Globe2,
};

export default function IndustriesBand() {
  return (
    <section aria-labelledby="industries-band-heading" className="bg-[#EEF1F5] py-12 md:py-16">
      <div className="layout-container">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <Eyebrow rule>{industriesBand.eyebrow}</Eyebrow>
              <h2 id="industries-band-heading" className="mt-4 max-w-[660px] text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-its-navy">{industriesBand.title}</h2>
            </div>
            <p className="max-w-[520px] text-[15.5px] leading-[1.7] text-its-slate-ink lg:justify-self-end">Across different industries, ITS brings consistent workforce coordination, operational ownership, and technical standards to the work on the floor.</p>
          </div>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {industriesBand.items.map((item, index) => {
              const Icon = icons[item.key];
              return <li key={item.key}><Reveal delay={index * 0.04} className="h-full"><article className="h-full rounded-[18px] border border-[#D9DEE4] bg-white p-5 sm:p-6"><span className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-its-dusty-soft text-its-navy"><Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden /></span><h3 className="mt-5 text-[17px] font-semibold leading-[1.25] text-its-navy">{item.title}</h3><p className="mt-2 text-[14px] leading-[1.6] text-its-slate-ink">{item.label}</p></article></Reveal></li>;
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
