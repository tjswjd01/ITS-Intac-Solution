"use client";

import Link from "next/link";
import { useState } from "react";

import { cn } from "@/lib/utils";

type AccordionItemData = {
  id: number;
  title: string;
  description: string;
};

const accordionItems: AccordionItemData[] = [
  {
    id: 1,
    title: "Managed Operations",
    description: "Engineering-led management of people, processes, quality and KPIs.",
  },
  {
    id: 2,
    title: "Staffing & Workforce Management",
    description: "Flexible staffing for logistics, warehouse, manufacturing and professional roles.",
  },
  {
    id: 3,
    title: "Direct Placement",
    description: "Executive, professional, technical and bilingual talent acquisition.",
  },
  {
    id: 4,
    title: "U.S. Market Entry",
    description: "Workforce planning, facility/production-line support and U.S. operational setup.",
  },
  {
    id: 5,
    title: "Automation Solutions",
    description: "Customized refurbishment-process automation and AMR robots in our facility.",
  },
];

const DEFAULT_ACTIVE_INDEX = 0;

type AccordionItemProps = {
  item: AccordionItemData;
  isActive: boolean;
  onActivate: () => void;
};

function AccordionItem({ item, isActive, onActivate }: AccordionItemProps) {
  return (
    <button
      type="button"
      aria-expanded={isActive}
      className={cn(
        "group relative h-[320px] shrink-0 cursor-pointer overflow-hidden rounded-2xl text-left transition-all duration-700 ease-in-out sm:h-[400px] md:h-[460px]",
        "bg-[linear-gradient(180deg,#2A3F5F_0%,#1E3150_46%,#17273E_100%)]",
        "shadow-[inset_0_1px_0_rgba(205,226,255,0.30),inset_0_0_0_1px_rgba(160,190,235,0.11),inset_0_-24px_40px_-28px_rgba(0,0,0,0.55)]",
        isActive ? "w-[280px] md:w-[380px]" : "w-16 max-md:hidden",
      )}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
    >
      {/* Frosted glass: an even translucent sheet, brighter at the top, with a
          lit inner edge. No directional streak. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.055) 38%, rgba(255,255,255,0.018) 72%, rgba(255,255,255,0) 100%)",
        }}
      />
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-700",
          isActive ? "opacity-100" : "opacity-80",
        )}
        style={{
          background:
            "radial-gradient(100% 58% at 50% -6%, rgba(173,201,243,0.20), transparent 72%)",
        }}
      />

      {isActive ? (
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9CBDF0]">Featured Service</p>
          <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-white md:text-2xl">{item.title}</h3>
          <p className="mt-2 max-w-[300px] text-[13px] leading-[1.55] text-[#B9C6D8] md:text-sm md:leading-6">{item.description}</p>
        </div>
      ) : (
        <>
          <span className="absolute left-1/2 top-5 hidden -translate-x-1/2 font-mono text-[10.5px] tracking-[0.14em] text-[#8FA8C9] md:block">
            {String(item.id).padStart(2, "0")}
          </span>
          {/* Vertical writing rather than a rotated box: a rotated line keeps
              its horizontal width, so the longest label was being clipped at
              the foot of the strip. This one grows upward inside it. */}
          <span
            className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-base font-semibold text-[#E4EAF3] transition-colors duration-300 ease-in-out group-hover:text-white md:block md:text-[17px]"
            style={{ writingMode: "vertical-rl", transform: "translateX(-50%) rotate(180deg)" }}
          >
            {item.title}
          </span>
        </>
      )}
    </button>
  );
}

function MobileServiceCard({ item, isActive, onActivate }: AccordionItemProps) {
  return (
    <button
      type="button"
      aria-expanded={isActive}
      onClick={onActivate}
      className={cn(
        "w-full overflow-hidden rounded-2xl border text-left transition-all",
        isActive ? "border-[#13243F]/25 shadow-[0_12px_32px_rgba(10,58,134,0.12)]" : "border-[#E2E5EA] bg-white",
      )}
    >
      {isActive ? (
        <div className="relative min-h-[196px] bg-[linear-gradient(180deg,#2A3F5F_0%,#1E3150_46%,#17273E_100%)] shadow-[inset_0_1px_0_rgba(205,226,255,0.30),inset_0_0_0_1px_rgba(160,190,235,0.11)]">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.055) 38%, rgba(255,255,255,0.018) 72%, rgba(255,255,255,0) 100%), " +
                "radial-gradient(100% 58% at 50% -6%, rgba(173,201,243,0.20), transparent 72%)",
            }}
          />
          <div className="relative p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9CBDF0]">Featured Service</p>
            <h3 className="mt-2 text-lg font-semibold tracking-[-0.03em] text-white">{item.title}</h3>
            <p className="mt-2 text-[13px] leading-[1.6] text-[#B9C6D8]">{item.description}</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between px-4 py-4">
          <span className="text-[15px] font-semibold text-[#13243F]">{item.title}</span>
          <span className="text-[#13243F]">+</span>
        </div>
      )}
    </button>
  );
}

export default function ServicesHero2() {
  const [activeIndex, setActiveIndex] = useState(DEFAULT_ACTIVE_INDEX);

  return (
    <section className="section-shell pt-28 sm:pt-32 md:pt-40">
      <div className="layout-container">
        <div className="premium-card overflow-hidden rounded-[32px] bg-white px-5 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-10">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="w-full text-center lg:w-[42%] lg:text-left">
              <p className="eyebrow justify-center lg:justify-start">
                <span className="h-2 w-2 rounded-full bg-its-accent" aria-hidden />
                Our Solutions
              </p>
              <h1 className="section-title mx-auto mt-5 max-w-none lg:mx-0 lg:max-w-[16ch]">
                Workforce, operations and automation solutions.
              </h1>
              <p className="section-copy mx-auto mt-6 max-w-lg lg:mx-0">
                ITS provides Managed Operations, Staffing &amp; Workforce Management, Direct Placement, U.S. Market Entry, and Automation Solutions.
              </p>
              <div className="mt-8">
                <Link href="/contact" className="btn-primary w-full sm:w-auto">Get In Touch</Link>
              </div>
            </div>

            <div className="w-full lg:w-[58%]">
              <div className="flex flex-col gap-3 md:hidden">
                {accordionItems.map((item, index) => (
                  <MobileServiceCard key={item.id} item={item} isActive={index === activeIndex} onActivate={() => setActiveIndex(index)} />
                ))}
              </div>
              <div className="hidden flex-row items-center justify-start gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:flex md:justify-center md:gap-4 md:pb-0 [&::-webkit-scrollbar]:hidden">
                {accordionItems.map((item, index) => (
                  <AccordionItem key={item.id} item={item} isActive={index === activeIndex} onActivate={() => setActiveIndex(index)} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
