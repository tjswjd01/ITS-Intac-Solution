import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

import { Eyebrow } from "@/components/site/primitives";
import { operationalExpertise } from "@/content/industries";

/**
 * 03 — what ITS runs itself.
 *
 * One wide band: a navy editorial panel beside a photograph of the line,
 * rather than six more cards. The highlights are capability names; the
 * process, the equipment list and the measures stay on the case study the
 * panel links to.
 */
export default function OperationalExpertise() {
  return (
    <section aria-labelledby="expertise-heading" className="bg-white py-12 md:py-16">
      <div className="layout-container">
        <div className="overflow-hidden rounded-[24px] border border-its-line lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <div className="bg-its-navy p-7 sm:p-9 lg:p-11">
            <Eyebrow onDark index={3} rule>
              {operationalExpertise.eyebrow}
            </Eyebrow>
            <h2
              id="expertise-heading"
              className="mt-5 max-w-[460px] text-[clamp(1.6rem,2.7vw,2.1rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-white"
            >
              {operationalExpertise.title}
            </h2>
            <p className="mt-4 max-w-[480px] text-[15px] leading-[1.75] text-[#B9C6D8]">
              {operationalExpertise.copy}
            </p>

            <ul className="mt-7 grid gap-x-7 gap-y-3 sm:grid-cols-2">
              {operationalExpertise.capabilities.map((capability) => (
                <li key={capability} className="flex items-start gap-2.5">
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#9CBDF0]"
                  >
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="text-[13.5px] leading-[1.5] text-[#DCE4EF]">{capability}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              {operationalExpertise.ctas.map((cta, index) => (
                <Link
                  key={cta.href}
                  href={cta.href}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[14px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    index === 0
                      ? "bg-white text-its-navy hover:bg-[#E8EFFA]"
                      : "border border-white/30 text-white hover:border-white"
                  }`}
                >
                  {cta.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              ))}
            </div>
          </div>

          <div className="relative min-h-[260px] lg:min-h-full">
            <Image
              src={operationalExpertise.image}
              alt={operationalExpertise.imageAlt}
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
