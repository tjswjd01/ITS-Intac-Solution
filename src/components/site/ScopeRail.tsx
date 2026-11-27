import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck2,
  HardHat,
  Headset,
  IdCard,
  Layers,
  Search,
  Settings2,
  Target,
  TrendingUp,
  UserRoundPlus,
  Users,
  type LucideIcon,
} from "lucide-react";

import {
  ownerLabel,
  scopeAreas,
  scopeModels,
  type Owner,
  type ScopeAreaKey,
} from "@/content/scope";

import { Eyebrow, SectionTitle } from "./primitives";

/**
 * The same split as the scope table, drawn as one line through both sides.
 *
 * Two panels, each with its own rail: everything ITS employs and
 * administers on the left, everything the client directs on the right, and
 * the handover marked where the two rails meet. The rows still come from
 * src/content/scope.ts, so this can never drift from the comparison table.
 */
const icons: Record<ScopeAreaKey, LucideIcon> = {
  sourcing: Search,
  placement: UserRoundPlus,
  employment: IdCard,
  attendance: CalendarCheck2,
  people: Layers,
  "workforce-reporting": BarChart3,
  direction: HardHat,
  kpi: Target,
  process: Settings2,
  issues: Headset,
  performance: TrendingUp,
};

function Panel({
  badge,
  badgeTone,
  heading,
  areas,
  model,
  railTone,
  className,
}: {
  badge: string;
  badgeTone: string;
  heading: string;
  areas: typeof scopeAreas[number][];
  model: { owners: Record<ScopeAreaKey, Owner> };
  railTone: string;
  className: string;
}) {
  return (
    <div className={`rounded-[24px] border p-6 sm:p-8 ${className}`}>
      <span
        className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] ${badgeTone}`}
      >
        {badge}
      </span>

      <h3 className="mt-5 text-[clamp(1.05rem,1.6vw,1.3rem)] font-semibold leading-[1.3] tracking-[-0.03em] text-its-navy">
        {heading}
      </h3>

      {/* The rail: one line, a node per responsibility. */}
      <ol className="mt-7 grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-3 lg:flex lg:gap-x-6">
        {areas.map((area) => {
          const Icon = icons[area.key as ScopeAreaKey];
          const owner = model.owners[area.key as ScopeAreaKey];

          return (
            <li key={area.key} className="relative lg:flex-1">
              {/* Hairline and node, desktop only — stacked columns do not need it. */}
              <span
                aria-hidden
                className={`absolute left-0 right-[-24px] top-[7px] hidden h-px lg:block ${railTone}`}
              />
              <span
                aria-hidden
                className="relative hidden h-3.5 w-3.5 rounded-full border-[1.5px] border-its-accent bg-white lg:block"
              />

              <span className="mt-0 flex h-11 w-11 items-center justify-center rounded-[14px] bg-its-dusty-soft text-its-navy lg:mt-6">
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden />
              </span>

              <h4 className="mt-3.5 text-[13.5px] font-semibold leading-[1.35] tracking-[-0.015em] text-its-navy">
                {area.label}
                {owner !== "its" && owner !== "client" ? (
                  <span className="mt-1 block text-[11.5px] font-medium text-its-accent-ink">
                    {ownerLabel[owner]}
                  </span>
                ) : null}
              </h4>
              <p className="mt-2 text-[12.5px] leading-[1.55] text-its-slate-ink">{area.note}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function ScopeRail({
  modelKey,
  eyebrow,
  title,
  copy,
  index,
  className = "bg-its-offwhite py-14 md:py-18",
  footnote,
}: {
  modelKey: string;
  eyebrow: string;
  title: string;
  copy: string;
  index?: number;
  className?: string;
  footnote?: { text: string; label: string; href: string };
}) {
  const model = scopeModels.find((m) => m.key === modelKey);
  if (!model) return null;

  const itsAreas = scopeAreas.filter((area) => model.owners[area.key as ScopeAreaKey] !== "client");
  const clientAreas = scopeAreas.filter(
    (area) => model.owners[area.key as ScopeAreaKey] === "client",
  );

  return (
    <section aria-labelledby={`${modelKey}-scope-heading`} className={className}>
      <div className="layout-container">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-16">
          <div>
            <Eyebrow rule index={index}>
              {eyebrow}
            </Eyebrow>
            <SectionTitle className="mt-5 text-[clamp(1.7rem,3vw,2.4rem)]">
              <span id={`${modelKey}-scope-heading`}>{title}</span>
            </SectionTitle>
          </div>
          <p className="max-w-[520px] text-[16px] leading-[1.75] text-its-slate-ink lg:border-l lg:border-its-line lg:pl-8 lg:pt-2">
            {copy}
          </p>
        </div>

        <div className="relative mt-11 grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-5">
          <Panel
            badge="ITS manages"
            badgeTone="bg-its-navy text-white"
            heading="Employment & workforce administration"
            areas={[...itsAreas]}
            model={model}
            railTone="bg-its-accent/35"
            className="border-its-accent-soft bg-its-accent-soft/55"
          />

          <Panel
            badge="Client directs"
            badgeTone="bg-its-accent-soft text-its-accent-ink"
            heading="Operational direction & business results"
            areas={[...clientAreas]}
            model={model}
            railTone="bg-its-line"
            className="border-its-line bg-white"
          />

          {/* Where the handover happens, marked once, between the two rails. */}
          <span
            aria-hidden
            className="absolute left-1/2 top-[118px] hidden h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-its-line bg-white text-its-navy shadow-[0_8px_22px_rgba(19,36,63,0.10)] lg:flex"
          >
            <Users className="h-5 w-5" strokeWidth={1.6} />
          </span>
        </div>

        {footnote ? (
          <p className="mt-6 text-[14px] text-its-slate-ink">
            {footnote.text}{" "}
            <Link
              href={footnote.href}
              className="font-semibold text-its-navy underline decoration-its-accent decoration-2 underline-offset-[5px] hover:text-its-accent-ink"
            >
              {footnote.label}
            </Link>{" "}
            <ArrowRight className="inline h-3.5 w-3.5 align-[-2px]" aria-hidden />
          </p>
        ) : null}

        <p className="sr-only">
          {scopeAreas
            .map((area) => `${area.label}: ${ownerLabel[model.owners[area.key as ScopeAreaKey]]}`)
            .join(". ")}
        </p>
      </div>
    </section>
  );
}
