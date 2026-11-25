import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Eyebrow, textLinkClassName } from "@/components/site/primitives";

const capabilities = [
  "Workforce management and talent acquisition",
  "Operational execution and quality oversight",
  "U.S. market entry and technical process support",
];

export default function HomeSolutionsIntro() {
  return (
    <section aria-labelledby="home-solutions-intro-heading" className="bg-white py-12 md:py-16">
      <div className="layout-container">
        <div className="mx-auto grid max-w-[1180px] overflow-hidden rounded-[24px] border border-its-line bg-[#F7F8FA] md:grid-cols-[0.96fr_1.04fr]">
          <div className="relative min-h-[220px] bg-its-dusty-soft sm:min-h-[270px] md:min-h-[320px]">
            <Image
              src="/images/its-automation.jpeg"
              alt="Technical equipment supporting an ITS device refurbishment process"
              fill
              sizes="(min-width: 768px) 48vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-8 sm:px-9 sm:py-10 md:px-10 lg:px-14">
            <Eyebrow rule>One integrated operations partner</Eyebrow>
            <h2 id="home-solutions-intro-heading" className="mt-4 max-w-[570px] text-[clamp(1.7rem,3vw,2.45rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-its-navy">
              We connect the people and technical work that keep operations moving.
            </h2>
            <p className="mt-4 max-w-[560px] text-[15px] leading-[1.7] text-its-slate-ink sm:text-[16px]">
              ITS brings recruiting and workforce management together with engineering-led execution. Engage us for a focused hiring need, U.S. launch support, technical process improvement, or an operation managed end to end.
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {capabilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-its-navy">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-its-mint-ink" strokeWidth={2} aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="#integrated-solutions-title" className={`${textLinkClassName} mt-6 w-fit`}>
              Explore our solutions <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
