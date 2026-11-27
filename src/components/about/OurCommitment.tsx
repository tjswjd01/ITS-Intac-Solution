"use client";

import { motion, type Variants, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

import { Eyebrow } from "@/components/site/primitives";

// Approved copy. Four principles, in this order, with the wording signed off by
// the owner on 2026-11-26; do not paraphrase.
const principles: { number: string; title: string; description: string }[] = [
  {
    number: "01",
    title: "Accountability",
    description:
      "Taking ownership, not just providing support. We establish clear responsibilities, maintain transparent communication, and follow through on our commitments.",
  },
  {
    number: "02",
    title: "Hands-On Execution",
    description:
      "Turning plans into operational results. Our teams work directly with people, processes, and operations to deliver practical solutions that meet real business needs.",
  },
  {
    number: "03",
    title: "Measurable Performance",
    description:
      "Managing with data and clear standards. We use defined performance measures, operational visibility, and structured reporting to monitor progress and support informed decisions.",
  },
  {
    number: "04",
    title: "Continuous Improvement",
    description:
      "Improving the way work gets done. We identify operational challenges, refine processes, and apply our practical expertise and technology to support better performance over time.",
  },
];

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const sectionVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.28, staggerChildren: 0.1 } },
};

export default function OurCommitment() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const shouldShow = Boolean(prefersReducedMotion) || isInView;

  return (
    <section
      ref={sectionRef}
      id="our-commitment"
      aria-labelledby="commitment-heading"
      className="bg-[#F5F6F8] py-14 md:py-18 lg:py-20"
    >
      <motion.div
        className="layout-container"
        initial={prefersReducedMotion ? "visible" : "hidden"}
        animate={shouldShow ? "visible" : "hidden"}
        variants={sectionVariants}
      >
        {/* Two columns on desktop: the statement on the left, the principles on
            the right. The left side stays deliberately open — no photograph,
            no substitute graphic. */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-20">
          <div className="lg:pt-1">
            <motion.div variants={revealVariants} className="flex items-center gap-5">
              <Eyebrow index={3}>Our Commitment</Eyebrow>
              <span aria-hidden className="h-px flex-1 bg-its-line" />
            </motion.div>

            <motion.h2
              id="commitment-heading"
              variants={revealVariants}
              className="mt-7 text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-its-navy"
            >
              Built on Expertise.
              <br />
              <span className="text-its-accent">Driven by Execution.</span>
            </motion.h2>

            <motion.p
              variants={revealVariants}
              className="mt-6 max-w-[460px] text-[15.5px] leading-[1.8] text-its-slate-ink md:text-[16px]"
            >
              Across workforce solutions, managed operations, recruiting, and engineering, ITS
              brings the same commitment to every engagement: clear accountability, hands-on
              execution, measurable performance, and continuous improvement.
            </motion.p>
          </div>

          <motion.ol variants={listVariants} className="lg:pt-2">
            {principles.map(({ number, title, description }) => (
              <motion.li
                key={number}
                variants={revealVariants}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-5 border-t border-its-line py-5 first:border-t-0 first:pt-0 sm:gap-7 md:py-6"
              >
                <span
                  aria-hidden
                  className="flex h-[66px] w-[66px] items-center justify-center rounded-[18px] bg-white/70 text-[26px] font-semibold tabular-nums tracking-[-0.04em] text-its-accent md:h-[76px] md:w-[76px] md:text-[31px]"
                >
                  {number}
                </span>

                <div className="border-l border-its-line pl-5 sm:pl-7">
                  <h3 className="text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-its-navy md:text-[20px]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-its-slate-ink md:text-[15px]">
                    {description}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </motion.div>
    </section>
  );
}
