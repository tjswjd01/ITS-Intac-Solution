import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { closing } from "@/content/workforceSolutions";

/**
 * Closing band. A cool-grey editorial band with navy type rather than a
 * fourth navy block: the footer below is the page's dark surface, and the
 * ongoing-support section already carries the navy moment.
 */
export default function WorkforceCTA() {
  return (
    <section id="workforce-cta" className="bg-its-cool py-14 md:py-18">
      <div className="layout-container">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div>
            <h2 className="max-w-[640px] text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-its-navy">
              {closing.title}
            </h2>
            <p className="mt-4 max-w-[620px] text-[16px] leading-[1.75] text-its-slate-ink">
              {closing.copy}
            </p>
          </div>

          <Link
            href={closing.cta.href}
            className="inline-flex min-h-12 shrink-0 items-center gap-2.5 self-start rounded-full bg-its-navy px-7 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#1C3257] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-navy lg:self-auto"
          >
            {closing.cta.label}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
