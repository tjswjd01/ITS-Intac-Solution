"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import NumberedSectionEyebrow from "./NumberedSectionEyebrow";

const steps = [
  {
    number: "01",
    title: "Tell Us Your Needs",
    description: "Discuss your workforce and operational goals.",
  },
  {
    number: "02",
    title: "Build the Right Solution",
    description: "We align the right people, expertise, and service scope.",
  },
  {
    number: "03",
    title: "Execute & Improve",
    description: "We support execution and measure performance.",
  },
];

export default function HowToGetStarted() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.15 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-to-get-started"
      aria-labelledby="how-to-get-started-title"
      className="bg-[#F5F6F8] px-5 py-16 sm:py-14 md:py-18"
    >
      <div className="mx-auto max-w-[1160px]">
        <div
          className={`text-center transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
            visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
          style={{ transitionDelay: visible ? "80ms" : "0ms" }}
        >
          <NumberedSectionEyebrow
            number="08"
            label="How to Get Started"
            className="justify-center"
          />
          <h2
            id="how-to-get-started-title"
            className="mt-4 text-[28px] font-semibold tracking-[-0.035em] text-[#13243F] sm:text-[32px] md:text-[38px]"
          >
            Three Steps to Working With ITS.
          </h2>
        </div>

        <div className="relative mt-12 md:mt-16">
          <div
            aria-hidden="true"
            className="absolute left-[16.66%] right-[16.66%] top-[23px] hidden h-px bg-[#D6DCE3] md:block"
          />

          <div className="grid grid-cols-1 gap-9 md:grid-cols-3 md:gap-8">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`relative flex flex-col items-center text-center transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                  visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
                style={{ transitionDelay: visible ? `${160 + index * 130}ms` : "0ms" }}
              >
                <div className="relative z-10 flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#D6DCE3] bg-white text-[13px] font-medium tabular-nums text-[#13243F]">
                  {step.number}
                </div>
                <h3 className="mt-6 text-[16px] font-semibold text-[#13243F]">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[290px] text-[14px] leading-[1.7] text-[#8A94A3]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`mt-12 flex justify-center transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none md:mt-14 ${
            visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
          style={{ transitionDelay: visible ? "600ms" : "0ms" }}
        >
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center gap-5 rounded-full bg-[#13243F] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#263B59] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#13243F] motion-reduce:transition-none"
          >
            Contact Us
            <span aria-hidden="true" className="text-lg">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
