"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

/**
 * The one-line positioning statement under the Solutions hero.
 *
 * Set as a pull quote: italic, between two light quotation marks, on a
 * brushed metallic panel. The words appear left to right as if being
 * written, and a marker block is drawn behind three phrases once each has
 * landed. It runs once, when the section scrolls into view, and settles on
 * the finished sentence. The site font is kept — no handwriting face — and
 * the marker is the ITS accent, faint enough that the navy text keeps its
 * contrast.
 */
type Part =
  | { kind: "text"; words: string[] }
  | { kind: "bold"; words: string[] }
  | { kind: "mark"; words: string[]; tail?: string };

// Three markers, on the nouns only: the qualifier "specialized" carries
// weight but no block, so each stroke sits exactly on the word it marks.
const SENTENCE: Part[] = [
  { kind: "text", words: ["Connecting"] },
  { kind: "bold", words: ["specialized"] },
  { kind: "mark", words: ["talent"], tail: "," },
  { kind: "text", words: ["workforce", "management,"] },
  { kind: "mark", words: ["operations"], tail: "," },
  { kind: "text", words: ["and"] },
  { kind: "mark", words: ["technology"] },
  { kind: "text", words: ["to", "help", "businesses", "move", "forward."] },
];

/** Seconds between one word landing and the next starting. */
const WORD_STEP = 0.07;

export default function ServicesIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.45 });
  const reduced = useReducedMotion();
  const play = !reduced && inView;
  const settled = Boolean(reduced) || inView;

  let wordIndex = -1;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="solutions-intro"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FCFDFE_0%,#F4F7FB_55%,#FAFBFD_100%)] py-20 md:py-28"
    >
      {/* Brushed grain: the bands fade in and out instead of stepping, so at
          this opacity they read as texture rather than stripes. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(19,36,63,0)_0px,rgba(19,36,63,0.014)_44px,rgba(19,36,63,0)_88px)]"
      />
      {/* Two wide highlights crossing the panel: the metallic sheen. Nothing
          tinted sits behind the words. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(101deg,rgba(255,255,255,0)_4%,rgba(255,255,255,0.9)_22%,rgba(255,255,255,0)_40%,rgba(255,255,255,0.7)_64%,rgba(255,255,255,0)_86%)]"
      />

      <div className="layout-container relative">
        <div className="relative mx-auto max-w-[1120px] px-8 sm:px-14">
          <span
            aria-hidden
            className="pointer-events-none absolute left-0 top-[-0.12em] select-none font-serif text-[clamp(2.8rem,5.2vw,4.2rem)] leading-none text-[#2B5FB4]"
          >
            &ldquo;
          </span>
          <span
            aria-hidden
            className="pointer-events-none absolute right-0 top-[-0.12em] select-none font-serif text-[clamp(2.8rem,5.2vw,4.2rem)] leading-none text-[#2B5FB4]"
          >
            &rdquo;
          </span>

          <p
            id="solutions-intro"
            className="text-center text-[clamp(1.3rem,2.9vw,2.3rem)] font-medium italic leading-[1.55] tracking-[-0.015em] text-its-navy"
          >
            {SENTENCE.map((part, partIndex) => {
              const heavy = part.kind !== "text";

              const words = part.words.map((word) => {
                wordIndex += 1;
                const delay = wordIndex * WORD_STEP;

                return (
                  <motion.span
                    key={`${word}-${wordIndex}`}
                    className={`inline-block ${heavy ? "font-semibold" : ""} ${
                      part.kind === "mark" ? "text-[#1E4C96]" : ""
                    }`}
                    initial={reduced ? false : { opacity: 0, y: 9, filter: "blur(5px)" }}
                    animate={
                      play || settled
                        ? { opacity: 1, y: 0, filter: "blur(0px)" }
                        : undefined
                    }
                    transition={{ duration: 0.42, delay, ease: "easeOut" }}
                  >
                    {word}
                  </motion.span>
                );
              });

              const spaced = words.flatMap((word, i) => (i === 0 ? [word] : [" ", word]));

              if (part.kind !== "mark") {
                return (
                  <span key={partIndex}>
                    {spaced}
                    {partIndex < SENTENCE.length - 1 ? " " : null}
                  </span>
                );
              }

              // The block is drawn only once the last word of the phrase has landed.
              const markDelay = wordIndex * WORD_STEP + 0.2;

              return (
                <span key={partIndex}>
                  <span className="relative inline-block">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute left-[0.02em] right-[-0.1em] top-1/2 h-[1.3em] -translate-y-1/2"
                    >
                      <motion.span
                        className="block h-full w-full origin-left rounded-[4px] bg-[rgba(96,170,255,0.26)]"
                        initial={reduced ? false : { scaleX: 0 }}
                        animate={play || settled ? { scaleX: 1 } : undefined}
                        transition={{ duration: 0.5, delay: markDelay, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </span>
                    <span className="relative">{spaced}</span>
                  </span>
                  {part.tail ? (
                    <span className="font-semibold text-[#1E4C96]">{part.tail}</span>
                  ) : null}
                  {partIndex < SENTENCE.length - 1 ? " " : null}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
