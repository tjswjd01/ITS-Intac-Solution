import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import NemoInterface from "@/components/services/operations/NemoInterface";
import Reveal from "@/components/site/Reveal";

import { caseStudiesIndex } from "@/content/caseStudies";

/**
 * The three cases. A card without a photograph shows the NEMO interface
 * drawing instead — better an honest schematic than a stock photograph
 * standing in for a system.
 */
export default function CaseStudyCards() {
  return (
    <section className="bg-white pb-16 pt-12 md:pb-20 md:pt-14">
      <div className="layout-container">
        <ul className="grid gap-6 lg:grid-cols-3">
          {caseStudiesIndex.items.map((item, index) => (
            <li key={item.slug} className="h-full">
              <Reveal delay={index * 0.06} className="h-full">
                <Link
                  href={item.href}
                  className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-black/[0.08] bg-white shadow-[0_14px_45px_rgba(15,23,42,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-its-accent focus-visible:ring-offset-2"
                >
                  {item.image ? (
                    <div className="relative aspect-[16/10] overflow-hidden bg-its-cool">
                      <Image
                        src={item.image}
                        alt={item.alt ?? ""}
                        fill
                        sizes="(min-width: 1024px) 32vw, 92vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/10] items-center justify-center bg-its-navy px-6">
                      <div className="w-full max-w-[320px]">
                        <NemoInterface rows={2} />
                      </div>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-its-accent-ink">
                      {item.eyebrow}
                    </p>
                    <h2 className="mt-3 text-[20px] font-semibold leading-[1.25] tracking-[-0.03em] text-[#13243F]">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-[14px] leading-[1.65] text-[#566173]">
                      {item.summary}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-black/[0.08] bg-[#F5F6F8] px-3 py-1 text-[12px] text-[#566173]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <span className="mt-auto flex items-center gap-1.5 pt-6 text-[13.5px] font-semibold text-its-navy">
                      Read the case
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2}
                        aria-hidden
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
