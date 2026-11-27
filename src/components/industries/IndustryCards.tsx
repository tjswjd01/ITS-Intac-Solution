import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Eyebrow } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";
import { industries } from "@/content/industries";

export default function IndustryCards() {
  return (
    <section aria-labelledby="industry-cards-heading" className="bg-white py-12 md:py-16">
      <div className="layout-container">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-9 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
            <div>
              <Eyebrow index={1} rule>Where we work</Eyebrow>
              <h2 id="industry-cards-heading" className="mt-4 max-w-[680px] text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-its-navy">Industries We Support</h2>
            </div>
            <p className="max-w-[420px] text-[15.5px] leading-[1.7] text-its-slate-ink">The client environments ITS works in. Industry-focused workforce and operational support, with the related services for each one.</p>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {industries.map((industry, index) => (
              <li key={industry.id} id={industry.id} className="scroll-mt-28">
                <Reveal delay={index * 0.04} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-its-line bg-white transition duration-300 hover:-translate-y-1 hover:border-[#C7D0DA] hover:shadow-[0_14px_34px_rgba(20,36,61,0.08)]">
                    <div className="relative aspect-[1.42/1] overflow-hidden bg-its-dusty-soft">
                      <Image src={industry.image} alt={industry.imageAlt} fill sizes="(min-width: 1280px) 23vw, (min-width: 640px) 46vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-its-accent-ink">0{index + 1} / Industry</p>
                      <h3 className="mt-2 text-[19px] font-semibold leading-[1.25] tracking-[-0.025em] text-its-navy">{industry.name}</h3>
                      <p className="mt-3 text-[14px] leading-[1.6] text-its-slate-ink">{industry.description}</p>
                      <ul className="mt-4 space-y-2 border-t border-its-line pt-4">
                        {industry.support.map((item) => <li key={item} className="flex gap-2 text-[13px] leading-[1.5] text-its-slate-ink"><span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2B5FB4]" />{item}</li>)}
                      </ul>
                      <div className="mt-auto pt-5">
                        <ul className="flex flex-wrap gap-2">
                          {industry.solutions.map((solution) => <li key={solution.href}><Link href={solution.href} className="inline-flex min-h-8 items-center rounded-full border border-its-line bg-its-offwhite px-3 text-[11px] font-medium text-its-navy transition-colors hover:border-its-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-navy">{solution.label}</Link></li>)}
                        </ul>
                        <Link href={industry.solutions[0].href} aria-label={`Explore ${industry.solutions[0].label} for ${industry.name}`} className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold text-its-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-navy">Explore {industry.solutions[0].label}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden /></Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
