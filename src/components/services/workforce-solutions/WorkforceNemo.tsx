import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import NemoInterface from "@/components/services/operations/NemoInterface";
import { Eyebrow, SectionTitle } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";

import { nemo } from "@/content/workforceSolutions";

/**
 * 05 — NEMO, compact.
 *
 * The old version showed four cells each reading "Screenshot placeholder",
 * which is the one thing a published page must never do. There is no
 * approved screenshot yet, so this shows a labelled drawing of the interface
 * and no figures of any kind.
 */
export default function WorkforceNemo() {
  return (
    <section aria-labelledby="nemo-heading" className="bg-white py-14 md:py-18">
      <div className="layout-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16">
          <div>
            <Eyebrow rule index={5}>
              {nemo.eyebrow}
            </Eyebrow>
            <SectionTitle className="mt-5 text-[clamp(1.7rem,3vw,2.4rem)]">
              <span id="nemo-heading">{nemo.title}</span>
            </SectionTitle>
            <p className="mt-5 max-w-[480px] text-[16px] leading-[1.75] text-its-slate-ink">
              {nemo.copy}
            </p>

            <ul className="mt-8 divide-y divide-its-line border-y border-its-line">
              {nemo.items.map((item, index) => (
                <li key={item.key}>
                  <Reveal delay={index * 0.04}>
                    <div className="py-4">
                      <h3 className="text-[15.5px] font-semibold leading-[1.3] tracking-[-0.02em] text-its-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.65] text-its-slate-ink">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-[13px] leading-[1.7] text-its-slate">{nemo.note}</p>

            <Link
              href={nemo.link.href}
              className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-its-navy hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-accent"
            >
              {nemo.link.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <figure className="m-0">
            <div className="rounded-[24px] bg-its-navy p-7 sm:p-9">
              <NemoInterface rows={4} />
            </div>
            <figcaption className="mt-3 text-[12.5px] leading-[1.6] text-its-slate">
              {nemo.caption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
