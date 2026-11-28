import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Eyebrow, navyButtonClassName } from "@/components/site/primitives";
import { heroV3 } from "@/content/directHire";

import ShortlistIllustration from "./ShortlistIllustration";

export const quietLinkClassName =
  "inline-flex min-h-12 items-center gap-2 px-2 text-[15px] font-semibold text-its-navy underline decoration-its-accent decoration-2 underline-offset-[6px] transition-colors hover:text-its-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-navy";

/**
 * Light hero: headline left, the shaped visual right.
 *
 * The three strengths that used to run underneath are gone: they repeated
 * Why ITS further down the page, and the owner's revision asks for each
 * point to be made once.
 */
export default function DirectHireHeroLight() {
  return (
    <section className="bg-its-offwhite pb-14 pt-28 md:pb-20 md:pt-36">
      <div className="layout-container">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-16">
          <div>
            <Eyebrow rule>{heroV3.label}</Eyebrow>
            <h1 className="mt-6 text-[clamp(2.5rem,5.2vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-its-navy">
              <span className="block">{heroV3.headline[0]}</span>
              <span className="block text-its-slate">{heroV3.headline[1]}</span>
            </h1>
            <p className="mt-4 text-[15px] font-medium leading-[1.5] tracking-[-0.01em] text-its-accent">
              {heroV3.subtitle}
            </p>
            <p className="mt-5 max-w-[520px] text-[17.5px] leading-[1.7] text-its-slate-ink">{heroV3.copy}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={heroV3.primary.href} className={navyButtonClassName}>
                {heroV3.primary.label}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a href={heroV3.secondary.href} className={quietLinkClassName}>
                {heroV3.secondary.label}
              </a>
            </div>
          </div>
          <ShortlistIllustration />
        </div>

      </div>
    </section>
  );
}
