import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Eyebrow } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";
import { engagementModels } from "@/content/industries";

/**
 * 04 — which model carries what.
 *
 * Short on purpose. This replaces a band that claimed one model everywhere
 * and one owner per scope; neither is true — the models differ, and who
 * carries what follows the contract. Each card routes to the page that sets
 * out the responsibilities in full.
 */
export default function IndustriesModels() {
  return (
    <section aria-labelledby="models-heading" className="bg-white py-12 md:py-16">
      <div className="layout-container">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow index={5} rule>
              {engagementModels.eyebrow}
            </Eyebrow>
            <h2
              id="models-heading"
              className="mt-5 max-w-[560px] text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-its-navy"
            >
              {engagementModels.title}
            </h2>
          </div>
          <p className="max-w-[520px] text-[16px] leading-[1.75] text-its-slate-ink lg:border-l lg:border-its-line lg:pl-8">
            {engagementModels.copy}
          </p>
        </div>

        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {engagementModels.items.map((item, index) => (
            <li key={item.key} className="h-full">
              <Reveal delay={index * 0.05} className="h-full">
                <article className="flex h-full flex-col rounded-[20px] border border-its-line bg-its-offwhite p-6">
                  <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.025em] text-its-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-its-slate-ink">
                    {item.description}
                  </p>
                  <Link
                    href={item.cta.href}
                    className="mt-auto inline-flex items-center gap-2 pt-6 text-[14px] font-semibold text-its-navy hover:text-its-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-accent"
                  >
                    {item.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
