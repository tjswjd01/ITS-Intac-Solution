import Image from "next/image";
import Link from "next/link";

import { industriesHero } from "@/content/industries";

/**
 * Industries hero — centred, on the owner's mockup.
 *
 * A chip, one headline with a drawn underline under a single word, two
 * lines of copy, one button, and a staggered strip of real ITS photographs
 * running off both edges. The photographs are the ones already approved for
 * this site: the operations floor, the packing stations, the refurbishment
 * line and two pieces of the equipment ITS built. Nothing here states a
 * figure, and no stock photograph stands in for an ITS site.
 */

/** Desktop strip: width, vertical offset and crop differ per photo so the row reads as a line of work, not a gallery of equal tiles. */
const stripLayout = [
  "mt-12 w-[26%] aspect-[4/5]",
  "mt-28 w-[15%] aspect-[3/4]",
  "mt-0 w-[30%] aspect-[16/11]",
  "mt-24 w-[14%] aspect-[3/4]",
  "mt-8 w-[23%] aspect-[4/5]",
];

export default function IndustriesHero() {
  const { badge, headline, copy, cta, photos } = industriesHero;

  return (
    <section className="overflow-hidden bg-its-offwhite pb-14 pt-28 md:pb-20 md:pt-36">
      <div className="layout-container">
        <div className="mx-auto flex max-w-[860px] flex-col items-center text-center">
          <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[12.5px] ring-1 ring-its-line">
            <span className="rounded-full bg-its-navy px-3 py-1 font-semibold tracking-[0.01em] text-white">
              {badge.chip}
            </span>
            <span className="text-its-slate">{badge.text}</span>
          </p>

          <h1 className="mt-7 text-[clamp(1.95rem,4.1vw,3.3rem)] font-semibold leading-[1.1] tracking-[-0.04em] text-its-navy">
            <span className="block">{headline.lead}</span>
            <span className="mt-1.5 block">
              {/* One word carries the colour, and a rough pastel stroke sits under it. */}
              <span className="relative inline-block text-its-accent">
                {headline.accent}
                <svg
                  viewBox="0 0 240 18"
                  preserveAspectRatio="none"
                  aria-hidden
                  className="absolute -bottom-[0.27em] left-[-2.5%] h-[0.32em] w-[105%] text-[#9FC2F0]"
                >
                  <path
                    d="M4 11.8C48 6.2 98 4.6 144 6.6C178 8.1 208 10.6 236 7.6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="7.5"
                    strokeLinecap="round"
                    opacity="0.5"
                  />
                  <path
                    d="M11 15.1C60 10.1 120 8.9 172 11.2C197 12.3 215 13.2 231 11.9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeDasharray="44 6 78 5 62"
                    opacity="0.85"
                  />
                </svg>
              </span>{" "}
              {headline.trail}
            </span>
          </h1>

          <p className="mt-7 max-w-[680px] text-[16.5px] leading-[1.75] text-its-slate-ink">
            {copy.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>

          <Link
            href={cta.href}
            className="mt-9 inline-flex min-h-12 items-center rounded-full bg-its-navy px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#0D1B30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-accent"
          >
            {cta.label}
          </Link>
        </div>
      </div>

      {/* The strip runs wider than the container so the outer photos crop at the edges. */}
      <div aria-label="Photographs of ITS operations, packing and refurbishment work" className="mt-12 md:mt-16">
        <div className="hidden w-[106%] -translate-x-[4%] items-start gap-4 md:flex">
          {photos.map((photo, index) => (
            <figure
              key={photo.src}
              className={`relative shrink-0 overflow-hidden rounded-[18px] bg-its-dusty-soft ${stripLayout[index]}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority={index < 3}
                sizes="30vw"
                className="object-cover"
              />
            </figure>
          ))}
        </div>

        {/* Below md the stagger stops reading; three photographs in a simple row do the same work. */}
        <div className="layout-container md:hidden">
          <div className="grid grid-cols-3 gap-3">
            {photos.slice(0, 3).map((photo, index) => (
              <figure
                key={photo.src}
                className={`relative overflow-hidden rounded-[14px] bg-its-dusty-soft ${
                  index === 1 ? "mt-6 aspect-[3/4]" : "aspect-[3/4]"
                }`}
              >
                <Image src={photo.src} alt={photo.alt} fill priority sizes="33vw" className="object-cover" />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
