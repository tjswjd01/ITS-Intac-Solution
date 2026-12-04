import GlobalSectionHeader from "@/components/services/global-business-support/GlobalSectionHeader";
import { GBS_BODY, GBS_HEADING } from "@/components/services/global-business-support/globalBusinessTheme";
import Reveal from "@/components/site/Reveal";

import { stages } from "@/content/globalBusinessSupport";

/**
 * 02 — the client's own journey: prepare, establish, operate.
 *
 * This is the company's expansion, not the ITS engagement workflow; Our
 * Process further down covers that, and the two must not repeat each other.
 */
export default function ExpansionStages() {
  return (
    <section
      id="expansion-stages"
      className="border-t border-black/[0.06] bg-[#F5F6F8] py-12 md:py-16"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <GlobalSectionHeader
          eyebrow={stages.eyebrow}
          title={stages.title}
          description={stages.copy}
        />

        <ol className="relative mt-11 grid gap-8 md:grid-cols-3 md:gap-6">
          <span
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-[6px] hidden h-px bg-its-line md:block"
          />

          {stages.items.map((item, index) => (
            <li key={item.key} className="relative">
              <Reveal delay={index * 0.06}>
                <span
                  aria-hidden
                  className="mb-6 hidden h-3 w-3 rounded-full bg-its-accent ring-4 ring-[#F5F6F8] md:block"
                />
                <p className="font-mono text-[12px] font-semibold tracking-[0.14em] text-its-accent-ink">
                  {item.step}
                </p>
                <h3
                  className="mt-2.5 text-[19px] font-semibold leading-[1.25] tracking-[-0.03em]"
                  style={{ color: GBS_HEADING }}
                >
                  {item.title}
                </h3>
                <p
                  className="mt-3 max-w-[360px] text-[14.5px] leading-[1.7]"
                  style={{ color: GBS_BODY }}
                >
                  {item.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
