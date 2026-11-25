import Image from "next/image";

import { capabilityMarquee } from "@/content/industries";

/** A quiet, looping strip of real ITS details and operating capabilities. */
export default function CapabilityMarquee() {
  const items = [...capabilityMarquee, ...capabilityMarquee];

  return (
    <section aria-label="What ITS supports across industries" className="bg-white py-8 md:py-10">
      <div className="layout-container">
        <div className="mx-auto max-w-[1280px] overflow-hidden rounded-[20px] border border-its-line bg-its-offwhite py-6 md:py-7">
      <div className="mb-5 flex items-end justify-between gap-4 px-5 sm:px-7">
        <p className="text-[12px] font-semibold uppercase tracking-[0.15em] text-its-mint-ink">Across the floor</p>
        <p className="hidden text-[13px] text-its-slate-ink sm:block">People, process and technical support</p>
      </div>
      <ul className="flex w-max items-center gap-3 motion-safe:animate-marquee">
        {items.map((item, index) => {
          const key = `${"label" in item ? item.label : item.image}-${index}`;
          if ("image" in item) {
            return (
              <li key={key} className="relative h-[58px] w-[110px] shrink-0 overflow-hidden rounded-[14px] bg-its-dusty-soft">
                <Image src={item.image} alt="" aria-hidden fill sizes="110px" className="object-cover" />
                <div aria-hidden className="absolute inset-0 bg-its-navy/15" />
              </li>
            );
          }
          return (
            <li key={key} className="shrink-0 rounded-full border border-[#D8DDE2] bg-white px-5 py-3 text-[14px] font-medium text-its-navy">
              {item.label}
            </li>
          );
        })}
      </ul>
        </div>
      </div>
    </section>
  );
}
