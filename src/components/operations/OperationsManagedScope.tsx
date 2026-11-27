import { Eyebrow, SectionTitle } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";
import { managed } from "@/content/managedOperations";

/**
 * 01 — what ITS takes responsibility for.
 *
 * A numbered editorial list rather than a card grid: this section is read in
 * order, and three sections on this page used the same grid, which is what
 * made the page feel repetitive. Equipment and automation keep their "where
 * the scope says so" qualifier in the copy.
 */
export default function OperationsManagedScope() {
  return (
    <section aria-labelledby="managed-scope-heading" className="bg-white py-14 md:py-20">
      <div className="layout-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow rule index={1}>
              {managed.eyebrow}
            </Eyebrow>
            <SectionTitle className="mt-5 text-[clamp(1.8rem,3.2vw,2.6rem)]">
              <span id="managed-scope-heading">{managed.title}</span>
            </SectionTitle>
            <p className="mt-5 max-w-[460px] text-[16px] leading-[1.75] text-its-slate-ink">
              {managed.copy}
            </p>
          </div>

          <ol className="lg:pt-2">
            {managed.items.map((item, index) => (
              <li key={item.key}>
                <Reveal delay={index * 0.04}>
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-5 border-t border-its-line py-6 first:border-t-0 first:pt-0 sm:gap-8 md:py-7">
                    <span
                      aria-hidden
                      className="pt-0.5 font-mono text-[13px] font-semibold tabular-nums text-its-dusty"
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-[19px] font-semibold leading-[1.25] tracking-[-0.02em] text-its-navy md:text-[21px]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.7] text-its-slate-ink md:text-[15px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
