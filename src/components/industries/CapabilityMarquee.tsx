import Image from "next/image";

import { capabilityMarquee } from "@/content/industries";

/** A row of capability chips alternating with small photographs, scrolling
 *  slowly across the page. The list is duplicated so the loop has no seam;
 *  it holds still under prefers-reduced-motion. */
export default function CapabilityMarquee() {
  const items = [...capabilityMarquee, ...capabilityMarquee];

  return (
    <section aria-label="What we support across industries" className="overflow-hidden bg-its-offwhite py-10 md:py-14">
      <ul className="flex w-max items-center gap-3 motion-safe:animate-marquee">
        {items.map((item, index) => {
          const key = `${"label" in item ? item.label : item.image}-${index}`;
          if ("image" in item) {
            return (
              <li key={key} className="relative h-[56px] w-[104px] shrink-0 overflow-hidden rounded-full bg-its-dusty-soft">
                <Image
                  src={item.image}
                  alt=""
                  aria-hidden
                  fill
                  sizes="104px"
                  className="object-cover"
                />
              </li>
            );
          }
          return (
            <li
              key={key}
              className="shrink-0 rounded-full border border-its-line bg-white px-6 py-3.5 text-[15px] font-medium tracking-[-0.01em] text-its-navy"
            >
              {item.label}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
