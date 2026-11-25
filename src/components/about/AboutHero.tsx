import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Eyebrow, lightButtonClassName, outlineButtonClassName } from "@/components/site/primitives";
import { aboutHero } from "@/content/about";

export default function AboutHero() {
  return (
    <section className="relative isolate flex min-h-[430px] items-center overflow-hidden bg-[#13243F] pb-10 pt-28 text-white md:min-h-[480px] md:pb-12 md:pt-32">
      <Image
        src={aboutHero.image}
        alt={aboutHero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[#13243F]/65" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#13243F]/35 via-[#13243F]/35 to-[#13243F]/75" aria-hidden />

      <div className="layout-container relative z-10 w-full">
        <div className="mx-auto max-w-[850px] text-center">
          <Eyebrow rule onDark className="justify-center text-white/85">
            {aboutHero.label}
          </Eyebrow>
          <h1 className="mt-5 text-[clamp(2.1rem,4.6vw,4rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-white">
            {aboutHero.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mx-auto mt-5 max-w-[700px] text-[15px] leading-[1.65] text-white/85 sm:text-[17px]">
            {aboutHero.copy}
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={aboutHero.primary.href} className={lightButtonClassName}>
              {aboutHero.primary.label}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href={aboutHero.secondary.href}
              className={`${outlineButtonClassName} border-white/50 bg-white/10 text-white hover:bg-white/20`}
            >
              {aboutHero.secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
