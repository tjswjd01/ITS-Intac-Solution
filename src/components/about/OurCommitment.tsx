"use client";

import {
  ChartNoAxesColumnIncreasing,
  RefreshCw,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { motion, type Variants, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

import { Eyebrow } from "@/components/site/primitives";

const principles: {
  number: string;
  title: string;
  description: string;
  Icon: LucideIcon;
}[] = [
  {
    number: "01",
    title: "Accountability",
    description: "Taking ownership of our responsibilities, from hiring through daily operations.",
    Icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Measurable Performance",
    description: "Using clear KPIs to monitor quality, workforce, and operational results.",
    Icon: ChartNoAxesColumnIncreasing,
  },
  {
    number: "03",
    title: "Continuous Improvement",
    description: "Identifying issues early and refining how work gets done.",
    Icon: RefreshCw,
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
  visible: {
    transition: { staggerChildren: 0.14 },
  },
};

const contentVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardsVariants: Variants = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.72, staggerChildren: 0.12 },
  },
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
      className="bg-[#F5F6F8] px-5 py-16 sm:py-14 md:py-18"
    >
      <motion.div
        className="mx-auto max-w-[1160px]"
        initial={prefersReducedMotion ? "visible" : "hidden"}
        animate={shouldShow ? "visible" : "hidden"}
        variants={sectionVariants}
      >
        <motion.div
          variants={contentVariants}
          className="mx-auto max-w-[960px] text-center"
        >
          <motion.div variants={revealVariants}>
            <Eyebrow index={3} className="justify-center">
              Our Commitment
            </Eyebrow>
          </motion.div>

          <motion.h2
            id="commitment-heading"
            variants={revealVariants}
            className="mt-5 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-[#13243F]"
          >
            Different Services.{" "}
            <span className="text-[#2B5FB4]">One Standard of Excellence.</span>
          </motion.h2>

          <motion.p
            variants={revealVariants}
            className="mx-auto mt-5 max-w-[780px] text-[15px] leading-[1.8] text-[#8A94A3] md:text-[16px]"
          >
            Whether managing people, improving processes, or operating a production floor, ITS applies
            the same commitment to accountability, measurable performance, and continuous
            improvement.
          </motion.p>
        </motion.div>

        <motion.div
          variants={cardsVariants}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-3"
        >
          {principles.map(({ number, title, description, Icon }) => (
            <motion.article
              key={number}
              variants={revealVariants}
              className="min-h-[210px] rounded-[20px] border border-[#E0E4E9] bg-white p-6 md:min-h-[225px] md:p-7"
            >
              <div className="flex items-start justify-between">
                <Icon
                  size={27}
                  strokeWidth={1.5}
                  className="text-[#8A94A3]"
                  aria-hidden="true"
                />
                <span className="text-[13px] font-semibold tabular-nums text-[#2B5FB4]">
                  {number}
                </span>
              </div>

              <h3 className="mt-8 text-[18px] font-semibold leading-[1.3] text-[#13243F]">
                {title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#8A94A3]">{description}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
