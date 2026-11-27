import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { navyButtonClassName, outlineButtonClassName } from "@/components/site/primitives";
import { aboutCta } from "@/content/about";
import { cn } from "@/lib/utils";

/**
 * Closing section on /about.
 *
 * Light on purpose: it sits directly above the navy footer, and when it was
 * navy too the two merged into one dark block and the call to action
 * disappeared. A barely-there brushed grain plus two wide highlights give the
 * panel a metallic surface without introducing a new colour.
 */
export default function AboutCta() {
  return (
    <section
      aria-labelledby="about-cta-heading"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FCFDFE_0%,#F6F8FA_55%,#FAFBFD_100%)] py-16 md:py-24"
    >
      {/* Brushed grain: the bands fade in and out instead of stepping, so at
          this opacity they read as texture rather than stripes. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(19,36,63,0)_0px,rgba(19,36,63,0.014)_44px,rgba(19,36,63,0)_88px)]"
      />
      {/* Two wide highlights crossing the panel: the metallic sheen. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(101deg,rgba(255,255,255,0)_6%,rgba(255,255,255,0.85)_24%,rgba(255,255,255,0)_42%,rgba(255,255,255,0.6)_66%,rgba(255,255,255,0)_88%)]"
      />

      <div className="layout-container relative">
        <div className="mx-auto flex max-w-[740px] flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-its-navy px-4 py-1.5 text-[12.5px] font-medium text-white">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#4D86E8]" />
            {aboutCta.badge}
          </span>

          <h2
            id="about-cta-heading"
            className="mt-7 text-[clamp(2rem,4.6vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-its-navy"
          >
            {aboutCta.title}
          </h2>

          <p className="mt-5 max-w-[560px] text-[16.5px] leading-[1.7] text-its-slate-ink">
            {aboutCta.copy}
          </p>

          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Link href={aboutCta.primary.href} className={cn(navyButtonClassName, "min-w-[210px]")}>
              {aboutCta.primary.label}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href={aboutCta.secondary.href}
              className={cn(outlineButtonClassName, "min-w-[170px] bg-white")}
            >
              {aboutCta.secondary.label}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
