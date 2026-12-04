"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { MoveRight } from "lucide-react";

import { GlobalSectionEyebrow } from "@/components/services/global-business-support/GlobalSectionHeader";
import UsPresenceGraphic from "@/components/services/global-business-support/UsPresenceGraphic";
import {
  GBS_BODY,
  GBS_HEADING,
} from "@/components/services/global-business-support/globalBusinessTheme";

import { intro } from "@/content/globalBusinessSupport";

const IMAGE_SRC = "/images/direct-placement-hero.jpg";
const IMAGE_FALLBACK = "/images/global-business-support/korean-business-meeting.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const entranceEase = [0.22, 1, 0.36, 1] as const;

export default function GlobalBusinessIntro() {
  const [imageSrc, setImageSrc] = useState(IMAGE_SRC);

  return (
    <section
      id="global-business-intro"
      className="border-t border-black/[0.06] bg-[#F5F6F8] py-12 md:py-16 lg:py-[120px]"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <div className="grid w-full min-w-0 grid-cols-1 gap-10 lg:grid-cols-[0.82fr_0.92fr_1.06fr] lg:items-center lg:gap-12">
          <motion.div
            className="flex w-full min-w-0 items-center justify-center lg:justify-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            transition={{ duration: 0.55, ease: entranceEase }}
          >
            <div className="relative aspect-[5/6] w-full max-w-[400px] overflow-hidden rounded-[28px] shadow-[0_18px_48px_rgba(15,23,42,0.10)]">
              <Image
                src={imageSrc}
                alt="Colleagues talking across a table in an office meeting"
                fill
                className="object-cover object-[46%_center]"
                sizes="(max-width: 1024px) min(100vw, 420px), 420px"
                onError={() => setImageSrc(IMAGE_FALLBACK)}
              />
            </div>
          </motion.div>

          <motion.div
            className="flex w-full min-w-0 flex-col justify-center lg:max-w-[380px]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease: entranceEase,
            }}
          >
            <GlobalSectionEyebrow className="justify-center lg:justify-start">
              {intro.eyebrow}
            </GlobalSectionEyebrow>

            <h2
              className="mt-5 text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.04em]"
              style={{ color: GBS_HEADING }}
            >
              {intro.title}{" "}
              <span className="text-its-accent">{intro.accent}</span>
            </h2>

            <div className="mt-6 space-y-4">
              {intro.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[15px] leading-[1.8] md:text-base"
                  style={{ color: GBS_BODY }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <Link
              href={intro.cta.href}
              className="mt-8 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-its-navy px-7 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#1C3257] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-navy"
            >
              {intro.cta.label}
              <MoveRight className="h-4 w-4" aria-hidden />
            </Link>
          </motion.div>

          <motion.div
            className="flex w-full min-w-0 items-center justify-center lg:justify-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            transition={{
              duration: 0.55,
              delay: 0.16,
              ease: entranceEase,
            }}
          >
            <UsPresenceGraphic />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
