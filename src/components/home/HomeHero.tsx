import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Eyebrow, navyButtonClassName, outlineButtonClassName } from "@/components/site/primitives";
import { hero } from "./homeContent";

export default function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[600px] items-end overflow-hidden bg-[#14243D] text-white sm:min-h-[580px] md:min-h-[640px]">
      <Image
        src="/images/its-hhp.png"
        alt="Technicians working across an ITS operations floor"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#101B2A]/50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,20,37,0.66)_0%,rgba(9,23,42,0.4)_48%,rgba(9,23,42,0.38)_100%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(7,20,37,0.5)_0%,transparent_48%)]" />

      <div className="layout-container relative z-10 w-full pb-[82px] pt-[138px] md:pb-[90px] md:pt-[158px]">
        <div className="mx-auto grid w-full max-w-[1240px] items-end gap-7 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
          <div>
            <Eyebrow rule onDark>{hero.eyebrow}</Eyebrow>
            <h1 className="mt-4 max-w-[620px] font-semibold text-[clamp(2.25rem,4.3vw,3.8rem)] leading-[1.04] tracking-[-0.04em] text-white">
              <span className="block">{hero.headline[0]}</span>
              <span className="mt-1 block">{hero.headline[1]} {hero.headlineAccent}</span>
            </h1>
          </div>

          <div className="max-w-[440px] md:justify-self-end">
            <p className="text-[15px] leading-[1.7] text-white/95 sm:text-[16px]">{hero.copy}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href={hero.primary.href} className={`${navyButtonClassName} w-fit !text-[#14243D] bg-white hover:bg-[#F3F5F8]`}>
                {hero.primary.label}<ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href={hero.secondary.href} className={`${outlineButtonClassName} w-fit border-white/55 bg-white/10 text-white hover:bg-white/20`}>
                {hero.secondary.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
