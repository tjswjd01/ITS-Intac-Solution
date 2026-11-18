"use client";

import Link from "next/link";
import { useState } from "react";

import { cn } from "@/lib/utils";

type AccordionItemData = {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
};

// The five ITS solutions, widest scope first — the same order as the Home
// page, the overview cards below and the menu.
// Photos are existing ITS assets. TODO(owner): swap in a photo per solution.
const accordionItems: AccordionItemData[] = [
  {
    id: 1,
    title: "Managed Operations",
    description:
      "Engineering-led management of people, processes, quality and KPIs.",
    imageUrl: "/images/its-hhp.png",
  },
  {
    id: 2,
    title: "Staffing & Workforce",
    description:
      "Flexible staffing for logistics, warehouse, manufacturing and professional roles.",
    imageUrl: "/images/who-warehouse.jpeg",
  },
  {
    id: 3,
    title: "Direct Hire",
    description:
      "Executive, professional, technical and bilingual talent acquisition.",
    imageUrl: "/images/who-team.jpeg",
  },
  {
    id: 4,
    title: "Automation & Robotics",
    description:
      "Customized refurbishment-process automation and AMR robots in our facility.",
    imageUrl: "/images/its-2025.png",
  },
  {
    id: 5,
    title: "U.S. Market Entry",
    description:
      "Workforce planning, facility/production-line support and U.S. operational setup.",
    imageUrl: "/images/its-2022.png",
  },
];

const FALLBACK_IMAGE = "/images/placeholder-photo.svg";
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
        "relative h-[320px] shrink-0 cursor-pointer overflow-hidden rounded-2xl bg-black text-left transition-all duration-700 ease-in-out sm:h-[400px] md:h-[460px]",
        isActive ? "w-[280px] md:w-[380px]" : "w-16 max-md:hidden",
      )}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
    >
      <img
        src={item.imageUrl}
        alt={item.title}
        className="absolute inset-0 h-full w-full object-cover brightness-75 saturate-50"
        onError={(event) => {
          const target = event.currentTarget;
          if (target.src.endsWith(FALLBACK_IMAGE)) return;
          target.onerror = null;
          target.src = FALLBACK_IMAGE;
        }}
      />

      <div className="absolute inset-0 bg-black/70" aria-hidden />

      {isActive ? (
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
            Featured Service
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-white md:text-2xl">
            {item.title}
          </h3>
          <p className="mt-2 max-w-[300px] text-[13px] leading-[1.55] text-white/75 md:text-sm md:leading-6">
            {item.description}
          </p>
        </div>
      ) : (
        <span className="absolute bottom-24 left-1/2 hidden w-auto -translate-x-1/2 rotate-90 whitespace-nowrap text-left text-base font-semibold text-white transition-all duration-300 ease-in-out md:block md:text-lg">
          {item.title}
        </span>
      )}
    </button>
  );
}

function MobileServiceCard({
  item,
  isActive,
  onActivate,
}: AccordionItemProps) {
  return (
    <button
      type="button"
      aria-expanded={isActive}
      onClick={onActivate}
      className={cn(
        "w-full overflow-hidden rounded-2xl border text-left transition-all",
        isActive
          ? "border-[#14243D]/25 shadow-[0_12px_32px_rgba(10,58,134,0.12)]"
          : "border-[#E3E5E8] bg-white",
      )}
    >
      {isActive ? (
        <div className="relative min-h-[220px]">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="absolute inset-0 h-full w-full object-cover brightness-75"
            onError={(event) => {
              const target = event.currentTarget;
              if (target.src.endsWith(FALLBACK_IMAGE)) return;
              target.onerror = null;
              target.src = FALLBACK_IMAGE;
            }}
          />
          <div className="absolute inset-0 bg-black/65" />
          <div className="relative p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
              Featured Service
            </p>
            <h3 className="mt-2 text-lg font-semibold tracking-[-0.03em] text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-[13px] leading-[1.6] text-white/78">
              {item.description}
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between px-4 py-4">
          <span className="text-[15px] font-semibold text-[#14243D]">
            {item.title}
          </span>
          <span className="text-[#14243D]">+</span>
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
                <span className="h-2 w-2 rounded-full bg-its-coral" aria-hidden />
                Our Solutions
              </p>

              <h1 className="section-title mx-auto mt-5 max-w-none lg:mx-0 lg:max-w-[16ch]">
                Workforce, operations and automation solutions.
              </h1>

              <p className="section-copy mx-auto mt-6 max-w-lg lg:mx-0">
                ITS provides direct hire, staffing and workforce management,
                engineering-led managed operations, refurbishment-process
                automation and U.S. market entry support.
              </p>

              <div className="mt-8">
                <Link href="/contact" className="btn-primary w-full sm:w-auto">
                  Get In Touch
                </Link>
              </div>
            </div>

            <div className="w-full lg:w-[58%]">
              <div className="flex flex-col gap-3 md:hidden">
                {accordionItems.map((item, index) => (
                  <MobileServiceCard
                    key={item.id}
                    item={item}
                    isActive={index === activeIndex}
                    onActivate={() => setActiveIndex(index)}
                  />
                ))}
              </div>

              <div className="hidden flex-row items-center justify-start gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:flex md:justify-center md:gap-4 md:pb-0 [&::-webkit-scrollbar]:hidden">
                {accordionItems.map((item, index) => (
                  <AccordionItem
                    key={item.id}
                    item={item}
                    isActive={index === activeIndex}
                    onActivate={() => setActiveIndex(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
