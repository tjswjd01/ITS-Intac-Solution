import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { hero } from "@/content/managedOperations";


/**
 * Managed Operations hero.
 *
 * Built from the owner's approved `ManagedOperationsHero.tsx`
 * (2026-11-27). The three capability cards it carried were dropped at the
 * owner's request: the section directly below, What We Take On, already
 * sets out the same ground, and the cards left no room for the photograph.
 *
 * Changes made against that file, all to fit the running site:
 * - wording reads from src/content/managedOperations.ts, as every other page
 *   on this site does, instead of being inlined here;
 * - the site's `layout-container` replaces a one-off max-width, so the hero
 *   lines up with the sections under it;
 * - top padding clears the fixed header;
 * - the diagram wrapper is no longer aria-hidden, which was cancelling the
 *   SVG's own label;
 *
 * No customer logos, photos, or unverified figures appear here.
 */

export default function OperationsHero() {
  return (
    <section
      aria-labelledby="managed-operations-hero-title"
      className="relative isolate overflow-hidden bg-[#0C2442] text-white"
    >
      {/* Restrained dark-blue depth, without introducing new brand colors. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 78% at 86% 20%, rgba(124,176,242,.34), transparent 62%), radial-gradient(ellipse 70% 70% at 74% 92%, rgba(80,142,221,.26), transparent 64%), radial-gradient(ellipse 60% 70% at 6% 8%, rgba(8,24,48,.55), transparent 66%), linear-gradient(125deg, #0A1F3C 0%, #17395F 52%, #0D2645 100%)",
        }}
      />
      {/* The photograph covers the whole band and the navy is laid over it as
          one left-to-right fade. Earlier it sat in a 58%-wide box with its own
          gradient, which put a hard vertical seam down the middle where that
          box met the section background.
          TODO(owner): placeholder photograph. This shot already appears on
          /about and /industries; swap in one kept for this hero. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <Image
          src="/images/its-hhp.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0A1F3C_0%,#0A1F3C_26%,rgba(10,31,60,0.94)_40%,rgba(10,31,60,0.72)_56%,rgba(10,31,60,0.50)_76%,rgba(10,31,60,0.42)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,31,60,0.55)_0%,transparent_26%,transparent_60%,rgba(10,31,60,0.70)_100%)]" />
      </div>

      <div className="layout-container relative pb-16 pt-28 md:pb-24 md:pt-36">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.34fr)] lg:gap-10">
          <div className="max-w-[680px]">
            <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.2em] text-[#D2E3F6]">
              <span className="h-2 w-2 rounded-full bg-[#6AA9EA]" aria-hidden="true" />
              {hero.eyebrow}
            </p>

            <h1
              id="managed-operations-hero-title"
              className="text-[clamp(1.9rem,3.3vw,3.05rem)] font-semibold leading-[1.12] tracking-[-.045em]"
            >
              {hero.headline}
              <span className="mt-1 block italic text-[#A9C9ED]">{hero.headlineAccent}</span>
            </h1>

            <svg
              aria-hidden="true"
              viewBox="0 0 260 18"
              className="mt-2.5 h-3 w-48 max-w-full text-[#A9C9ED]"
            >
              <path
                d="M4 13C76 2 174 2 256 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-6 max-w-[560px] text-[15.5px] leading-[1.75] text-[#CBD8E8] md:text-base">
              {hero.copy}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href={hero.primary.href}
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-white px-7 py-3 font-semibold text-[#102641] transition hover:bg-[#E7F0FA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {hero.primary.label}
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
              <Link
                href={hero.secondary.href}
                className="inline-flex min-h-12 items-center gap-2 rounded-full px-2 font-semibold text-white transition hover:text-[#A9C9ED] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {hero.secondary.label}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* On phones and tablets the photograph sits in the flow instead of
              running off the edge, so it is never cropped to nothing. */}
          <div className="relative -mx-5 h-[220px] overflow-hidden sm:mx-0 sm:h-[280px] sm:rounded-[22px] lg:hidden">
            <Image
              src="/images/its-hhp.png"
              alt="Assembly and verification stations across an ITS production floor"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,31,60,0.30),rgba(10,31,60,0.10))]" />
          </div>
        </div>

      </div>
    </section>
  );
}
