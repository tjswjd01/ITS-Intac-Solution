"use client";

import { motion } from "framer-motion";
import { BarChart3, Users, Workflow } from "lucide-react";
import Link from "next/link";

import { lightButtonClassName } from "@/components/site/primitives";
import { hero } from "@/content/managedOperations";

const capabilities = [
  {
    title: "The Workforce",
    description: "Recruited, employed and supervised by ITS, with backfill covered.",
    icon: Users,
  },
  {
    title: "The Process",
    description: "Standard work, quality checkpoints and the equipment behind them.",
    icon: Workflow,
  },
  {
    title: "The Reporting",
    description: "Productivity, quality and attendance against the measures we agree.",
    icon: BarChart3,
  },
] as const;

function SparkleBackground() {
  return (
    <div
      className="operations-sparkle pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <div className="operations-sparkle__layer operations-sparkle__layer--one" />
      <div className="operations-sparkle__layer operations-sparkle__layer--two" />
    </div>
  );
}

export default function OperationsHero() {
  return (
    <section className="relative overflow-hidden bg-[#13243F] pt-28 pb-12 md:pt-36 md:pb-14 lg:pb-16">
      <SparkleBackground />

      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(37,99,235,0.11),transparent_42%),radial-gradient(circle_at_14%_72%,rgba(14,165,233,0.06),transparent_40%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.025] via-transparent to-transparent"
        aria-hidden
      />

      <div className="layout-container relative z-10">
        <div className="max-w-[920px]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#C8D1DC]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-its-accent" aria-hidden />
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mt-4 max-w-[780px] text-[clamp(29px,3.38vw,51px)] font-medium leading-[1.04] tracking-[-0.045em] text-white"
          >
            {hero.headline}{" "}
            <span className="text-[#9CBDF0]">{hero.headlineAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mt-5 max-w-[640px] text-[14px] leading-[1.575] text-slate-400 md:text-[15px] md:leading-[1.75]"
          >
            {hero.copy}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link href={hero.primary.href} className={lightButtonClassName}>
              {hero.primary.label}
            </Link>
            <Link
              href={hero.secondary.href}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-[15px] font-medium text-white transition-colors duration-200 hover:border-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {hero.secondary.label}
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-11 lg:grid-cols-3"
        >
          {capabilities.map((capability) => {
            const Icon = capability.icon;

            return (
              <article
                key={capability.title}
                className="rounded-2xl border border-white/10 bg-white/[0.05] p-3.5 shadow-[0_4px_24px_rgba(0,0,0,0.12)] backdrop-blur-md transition-colors duration-300 hover:border-white/[0.14] hover:bg-white/[0.07]"
              >
                <div className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-[#C8D1DC]">
                  <Icon className="h-4 w-4" aria-hidden />
                </div>

                <p className="text-[13.5px] font-medium tracking-[-0.02em] text-white">
                  {capability.title}
                </p>

                <p className="mt-1 text-[12px] leading-5 text-[#C8D1DC]">
                  {capability.description}
                </p>
              </article>
            );
          })}
        </motion.div>
      </div>

      <style jsx>{`
        .operations-sparkle__layer {
          position: absolute;
          inset: -10%;
          will-change: transform, opacity;
        }

        .operations-sparkle__layer--one {
          opacity: 0.14;
          background-image:
            radial-gradient(
              circle,
              rgba(147, 197, 253, 0.38) 0.45px,
              transparent 0.95px
            ),
            radial-gradient(
              circle,
              rgba(191, 219, 254, 0.22) 0.6px,
              transparent 1.1px
            );
          background-size: 168px 168px, 248px 248px;
          background-position: 0 0, 84px 112px;
          animation: operations-sparkle-drift 36s ease-in-out infinite;
        }

        .operations-sparkle__layer--two {
          opacity: 0.1;
          background-image:
            radial-gradient(
              circle,
              rgba(125, 211, 252, 0.28) 0.4px,
              transparent 0.9px
            ),
            radial-gradient(
              circle,
              rgba(96, 165, 250, 0.18) 0.55px,
              transparent 1px
            );
          background-size: 212px 212px, 300px 300px;
          background-position: 52px 36px, 148px 188px;
          animation: operations-sparkle-drift-alt 44s ease-in-out infinite;
        }

        @keyframes operations-sparkle-drift {
          0%,
          100% {
            opacity: 0.1;
            transform: translate3d(0, 0, 0);
          }
          50% {
            opacity: 0.18;
            transform: translate3d(6px, -4px, 0);
          }
        }

        @keyframes operations-sparkle-drift-alt {
          0%,
          100% {
            opacity: 0.08;
            transform: translate3d(0, 0, 0);
          }
          50% {
            opacity: 0.15;
            transform: translate3d(-5px, 6px, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .operations-sparkle__layer--one,
          .operations-sparkle__layer--two {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
