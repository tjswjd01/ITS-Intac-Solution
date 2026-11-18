import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Eyebrow, navyButtonClassName } from "@/components/site/primitives";
import { industriesHero } from "@/content/industries";

/** Split hero: photograph on the left, statement on the right, with a small
 *  count callout sitting on the seam. */
export default function IndustriesHero() {
  return (
    <section className="bg-white pt-24 md:pt-28">
      <div className="layout-container">
        <div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="relative min-h-[240px] overflow-hidden rounded-[28px] bg-its-dusty-soft sm:min-h-[280px] lg:min-h-[400px]">
            <Image
              src={industriesHero.image}
              alt={industriesHero.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="relative flex flex-col justify-center rounded-[28px] bg-its-offwhite px-7 py-10 sm:px-10 lg:px-12 lg:py-14">
            <Eyebrow rule>{industriesHero.eyebrow}</Eyebrow>
            <h1 className="mt-6 text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-its-navy">
              <span className="block">{industriesHero.headline[0]}</span>
              <span className="block text-its-slate">{industriesHero.headline[1]}</span>
            </h1>
            <p className="mt-6 max-w-[460px] text-[17px] leading-[1.7] text-its-slate-ink">
              {industriesHero.copy}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link href={industriesHero.cta.href} className={navyButtonClassName}>
                {industriesHero.cta.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>

              <p className="flex items-center gap-3">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-its-coral text-[22px] font-semibold text-white">
                  {industriesHero.callout.value}
                </span>
                <span className="max-w-[150px] text-[13.5px] leading-[1.45] text-its-slate-ink">
                  {industriesHero.callout.label}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
