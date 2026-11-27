import Image from "next/image";

import { Eyebrow, SectionTitle } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";
import { workforceRoles } from "@/content/managedOperations";

/**
 * 02 — the kinds of people an ITS-managed operation is staffed with.
 *
 * Replaces the stacking-card workforce section, which did not hold together
 * and repeated section 01. A photograph of the floor carries the section and
 * the roles sit beside it in four groups.
 *
 * The roles are examples of what ITS can recruit, deploy or coordinate. The
 * note under them says so, and nothing here claims current headcount,
 * certifications or past placements.
 */
export default function OperationsWorkforceRoles() {
  return (
    <section aria-labelledby="workforce-roles-heading" className="bg-its-offwhite py-14 md:py-20">
      <div className="layout-container">
        {/* Both columns share a top and a bottom line: the photograph stretches
            to whatever height the role cards come to, so the block closes
            square instead of one side trailing off. */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-stretch lg:gap-14">
          <div className="flex flex-col">
            <Eyebrow rule index={2}>
              {workforceRoles.eyebrow}
            </Eyebrow>
            <SectionTitle className="mt-5 text-[clamp(1.8rem,3.2vw,2.6rem)]">
              <span id="workforce-roles-heading">{workforceRoles.title}</span>
            </SectionTitle>
            <p className="mt-5 max-w-[470px] text-[16px] leading-[1.75] text-its-slate-ink">
              {workforceRoles.copy}
            </p>

            <div className="relative mt-8 aspect-[4/3] min-h-[240px] overflow-hidden rounded-[22px] bg-its-dusty-soft sm:aspect-[16/10] lg:aspect-auto lg:flex-1">
              <Image
                src="/images/its-qa.png"
                alt="A technician loading devices into a test fixture on an ITS line"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <ul className="grid gap-4 sm:grid-cols-2">
              {workforceRoles.groups.map((group, index) => (
                <li key={group.key}>
                  <Reveal delay={index * 0.05} className="h-full">
                    <article className="h-full rounded-[20px] border border-its-line bg-white p-6">
                      <h3 className="text-[16.5px] font-semibold leading-[1.3] tracking-[-0.02em] text-its-navy">
                        {group.title}
                      </h3>
                      <ul className="mt-4 space-y-2.5 border-t border-its-line pt-4">
                        {group.roles.map((role) => (
                          <li
                            key={role}
                            className="flex gap-2.5 text-[14px] leading-[1.5] text-its-slate-ink"
                          >
                            <span
                              aria-hidden
                              className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-its-accent"
                            />
                            {role}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-[13px] leading-[1.6] text-its-slate">{workforceRoles.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
