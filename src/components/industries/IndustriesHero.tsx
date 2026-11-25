import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Eyebrow, navyButtonClassName } from "@/components/site/primitives";
import { industriesHero } from "@/content/industries";

const collageImages = [
  { src: "/images/who-warehouse.jpeg", alt: "Warehouse inventory and operations floor", className: "left-[8%] top-[13%] h-[62%] w-[52%]" },
  { src: "/images/its-hhp.png", alt: "ITS refurbishment production line", className: "right-[6%] top-[2%] h-[67%] w-[42%]" },
  { src: "/images/automation/equipment/grader.jpg", alt: "ITS engineering equipment used for device grading", className: "bottom-[2%] left-[22%] h-[45%] w-[42%]" },
  { src: "/images/IMG_E8933.JPG", alt: "Device testing equipment on an ITS line", className: "bottom-[8%] right-[2%] h-[37%] w-[30%]" },
];

export default function IndustriesHero() {
  return (
    <section className="overflow-hidden bg-its-offwhite pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="layout-container">
        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
          <div className="py-2 md:py-8">
            <Eyebrow rule>{industriesHero.eyebrow}</Eyebrow>
            <h1 className="mt-6 max-w-[620px] text-[clamp(2.3rem,4.6vw,4rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-its-navy">
              <span className="block">{industriesHero.headline[0]}</span>
              <span className="mt-1 block text-its-slate-ink">{industriesHero.headline[1]}</span>
            </h1>
            <p className="mt-6 max-w-[530px] text-[17px] leading-[1.75] text-its-slate-ink">{industriesHero.copy}</p>
            <Link href={industriesHero.cta.href} className={`${navyButtonClassName} mt-8`}>
              {industriesHero.cta.label}<ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <div aria-label="Photos of ITS operations, logistics and engineering work" className="relative mx-auto h-[340px] w-full max-w-[620px] sm:h-[440px] lg:h-[480px]">
            {collageImages.map((image, index) => (
              <figure key={image.src} className={`absolute overflow-hidden rounded-[18px] border-[3px] border-its-offwhite bg-its-dusty-soft shadow-[0_14px_34px_rgba(20,36,61,0.12)] ${image.className} ${index === 2 ? "z-20" : index === 3 ? "z-30" : index === 1 ? "z-10" : "z-0"}`}>
                <Image src={image.src} alt={image.alt} fill priority={index < 2} sizes="(min-width: 1024px) 28vw, 80vw" className="object-cover" />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
