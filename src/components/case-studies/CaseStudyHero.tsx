import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Eyebrow } from "@/components/site/primitives";

/** Frames the refurbishment detail as one case of Managed Operations, with a
 *  way back to the model it proves. */
export default function CaseStudyHero() {
  return (
    <section className="bg-its-navy pb-14 pt-28 md:pb-16 md:pt-36">
      <div className="layout-container">
        <Link
          href="/services/operations"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#CBD3DD] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Managed Operations
        </Link>

        <div className="mt-7 max-w-[780px]">
          <Eyebrow onDark rule>
            Case Study
          </Eyebrow>
          <h1 className="mt-5 text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-white">
            A Mobile-Device Line,{" "}
            <span className="text-[#F2B4A6]">Run End to End.</span>
          </h1>
          <p className="mt-6 max-w-[620px] text-[17px] leading-[1.7] text-[#CBD3DD]">
            ITS operates a mobile-device refurbishment line in Texas under the
            Managed Operations model: ITS employs and supervises the workforce,
            owns the process and quality, builds much of the equipment, and
            reports against agreed measures. This is what the model looks like
            on one floor.
          </p>
        </div>
      </div>
    </section>
  );
}
