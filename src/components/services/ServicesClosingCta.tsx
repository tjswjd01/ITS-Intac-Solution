import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { navyButtonClassName } from "@/components/site/primitives";

/**
 * The closing call to action on the Solutions page, directly above the
 * footer.
 *
 * Light, with soft blue swells rising from the bottom corners so the band has
 * depth without a second dark block before the navy footer. "Solution" is set
 * in italic and carries a drawn swash; the site font is kept throughout — no
 * script face, which would be an outside font request.
 */
export default function ServicesClosingCta() {
  return (
    <section
      aria-labelledby="services-closing-cta"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FCFDFE_0%,#F7FAFD_62%,#F2F6FC_100%)] py-20 md:py-28"
    >
      {/* Soft swells across the lower half: two bands sweeping up from the
          left and one rising at the right, so the band has depth without a
          second dark block before the navy footer. */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[64%] w-full"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path d="M0 320 L0 150 C 320 232 820 286 1440 252 L1440 320 Z" fill="#EEF4FC" />
        <path d="M1440 320 L1440 36 C 1214 118 1006 226 866 320 Z" fill="#EEF4FC" />
        <path d="M0 320 L0 236 C 300 282 840 318 1440 300 L1440 320 Z" fill="#E3ECF9" />
      </svg>
      <div className="layout-container relative">
        <div className="mx-auto max-w-[1000px] text-center">
          <h2
            id="services-closing-cta"
            className="text-[clamp(1.9rem,4.2vw,3.2rem)] font-bold leading-[1.14] tracking-[-0.04em] text-its-navy"
          >
            Let&rsquo;s Find the Right{" "}
            <br className="hidden lg:block" />
            <span className="relative mr-[0.1em] inline-block whitespace-nowrap italic">
              Solution
              <svg
                aria-hidden="true"
                className="absolute inset-x-[-0.07em] bottom-[-0.3em] h-[0.3em] w-[calc(100%+0.14em)]"
                viewBox="0 0 220 20"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  d="M4 14 C 52 5, 150 3, 216 9"
                  stroke="#7E97BE"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            for Your Business.
          </h2>

          <p className="mx-auto mt-7 max-w-[640px] text-[16.5px] leading-[1.7] text-its-slate-ink md:text-[17px]">
            Tell us about your business needs, and we&rsquo;ll help you identify the right level of
            support.
          </p>

          <Link href="/contact" className={`${navyButtonClassName} mt-9 px-8`}>
            Get in Touch
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
