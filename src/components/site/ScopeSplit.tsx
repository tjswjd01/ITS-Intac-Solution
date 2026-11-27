import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  ownerLabel,
  scopeAreas,
  scopeModels,
  type Owner,
  type ScopeAreaKey,
} from "@/content/scope";

import { Eyebrow, SectionTitle } from "./primitives";

// Two columns, as the approved scope table has no shared responsibilities:
// an area is either carried by ITS or kept by the client. The two qualified
// ITS values ("ITS supports", "ITS, when ITS employs") sit on the ITS side
// and keep their qualifier on the row itself.
const groups: { key: "its" | "client"; owners: Owner[]; heading: string; tone: string }[] = [
  {
    key: "its",
    owners: ["its", "its-support", "its-when-employer"],
    heading: "ITS carries",
    tone: "border-its-navy bg-its-navy text-white",
  },
  {
    key: "client",
    owners: ["client"],
    heading: "You keep",
    tone: "border-its-line bg-white text-its-navy",
  },
];

/**
 * The one model's scope, read off the shared scope table: what ITS carries,
 * what is shared, and what stays with the client. Every engagement page
 * opens with this, so the three pages answer the same question the same way
 * and can never drift from the table on the Home page.
 */
export default function ScopeSplit({
  modelKey,
  eyebrow,
  title,
  copy,
  index,
  className = "bg-white py-12 md:py-16",
}: {
  modelKey: string;
  eyebrow: string;
  title: string;
  copy: string;
  index?: number;
  className?: string;
}) {
  const model = scopeModels.find((m) => m.key === modelKey);
  if (!model) return null;

  const areaFor = (owners: Owner[]) =>
    scopeAreas.filter((area) => owners.includes(model.owners[area.key as ScopeAreaKey]));

  const shown = groups.filter((g) => areaFor(g.owners).length > 0);

  return (
    <section aria-labelledby={`${modelKey}-scope-heading`} className={className}>
      <div className="layout-container">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow rule index={index}>
              {eyebrow}
            </Eyebrow>
            <SectionTitle className="mt-5 text-[clamp(1.8rem,3.2vw,2.6rem)]">
              <span id={`${modelKey}-scope-heading`}>{title}</span>
            </SectionTitle>
          </div>
          <p className="max-w-[520px] text-[16.5px] leading-[1.7] text-its-slate-ink lg:border-l lg:border-its-line lg:pl-8">
            {copy}
          </p>
        </div>

        <div className={`mt-10 grid gap-4 lg:grid-cols-2`}>
          {shown.map((group) => {
            const areas = areaFor(group.owners);
            const onDark = group.key === "its";
            return (
              <div key={group.key} className={`rounded-[22px] border p-7 ${group.tone}`}>
                <p
                  className={`text-[12px] font-semibold uppercase tracking-[0.14em] ${
                    onDark ? "text-[#9CBDF0]" : "text-its-accent-ink"
                  }`}
                >
                  {group.heading}
                </p>
                <ul className="mt-5 space-y-4">
                  {areas.map((area) => (
                    <li key={area.key}>
                      <p className={`text-[16px] font-semibold ${onDark ? "text-white" : "text-its-navy"}`}>
                        {area.label}
                        {onDark && model.owners[area.key as ScopeAreaKey] !== "its" ? (
                          <span className="ml-2 align-middle text-[12px] font-medium text-[#9CBDF0]">
                            {ownerLabel[model.owners[area.key as ScopeAreaKey]]}
                          </span>
                        ) : null}
                      </p>
                      <p
                        className={`mt-1 text-[14px] leading-[1.6] ${
                          onDark ? "text-[#CBD3DD]" : "text-its-slate-ink"
                        }`}
                      >
                        {area.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-[14px] text-its-slate-ink">
          Want a different split?{" "}
          <Link
            href="/services"
            className="font-semibold text-its-navy underline decoration-its-accent decoration-2 underline-offset-[5px] hover:text-its-accent-ink"
          >
            Compare all three models
          </Link>{" "}
          <ArrowRight className="inline h-3.5 w-3.5 align-[-2px]" aria-hidden />
        </p>

        <p className="sr-only">
          {scopeAreas
            .map((area) => `${area.label}: ${ownerLabel[model.owners[area.key as ScopeAreaKey]]}`)
            .join(". ")}
        </p>
      </div>
    </section>
  );
}
