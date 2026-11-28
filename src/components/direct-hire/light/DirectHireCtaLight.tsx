import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Eyebrow, navyButtonClassName, outlineButtonClassName } from "@/components/site/primitives";
import { ctaV3 } from "@/content/directHire";


/**
 * Closing card. The three proof chips beside it repeated screening,
 * bilingual talent and process transparency — all three are stated once in
 * Why ITS above — so the card is now the ask and nothing else.
 */
export default function DirectHireCtaLight() {
  return (
    <section aria-labelledby="direct-hire-cta-heading" className="bg-its-offwhite py-12 md:py-16">
      <div className="layout-container">
        <div className="rounded-[28px] border border-its-line bg-white px-7 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div>
            <Eyebrow rule>{ctaV3.label}</Eyebrow>
            <h2
              id="direct-hire-cta-heading"
              className="mt-5 max-w-[520px] text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-its-navy"
            >
              {ctaV3.title}
            </h2>
            <p className="mt-4 max-w-[480px] text-[16.5px] leading-[1.7] text-its-slate-ink">{ctaV3.copy}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={ctaV3.primary.href} className={navyButtonClassName}>
                {ctaV3.primary.label}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href={ctaV3.secondary.href} className={outlineButtonClassName}>
                {ctaV3.secondary.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
